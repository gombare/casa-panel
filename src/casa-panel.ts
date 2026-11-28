import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { styles } from './styles';
import { icon, type IconName } from './icons';
import type { ForecastDay, Hass, PanelConfig, ViewId } from './types';
import { devicesOf, fmtPower, isUnavailable, roomIdOf, todoId, watts, type Device } from './ha';
import { renderHome } from './views/home';
import { renderDevices } from './views/devices';
import { renderEnergy, loadWeek, type WeekDay } from './views/energy';
import { renderSecurity, loadActivity, type ActivityItem } from './views/security';
import { renderAutomations } from './views/automations';
import { locale, setLanguage, t } from './i18n';

const VIEWS: { id: ViewId; name: () => string; icon: IconName }[] = [
  { id: 'casa', name: () => t.navHome, icon: 'home' },
  { id: 'dispositivi', name: () => t.navDevices, icon: 'plug' },
  { id: 'energia', name: () => t.navEnergy, icon: 'bolt' },
  { id: 'sicurezza', name: () => t.navSecurity, icon: 'shield' },
  { id: 'automazioni', name: () => t.navAutomations, icon: 'sliders' },
];

/** English names accepted for `start_view`, next to the original ids. */
const VIEW_ALIAS: Record<string, ViewId> = {
  home: 'casa',
  devices: 'dispositivi',
  energy: 'energia',
  security: 'sicurezza',
  automations: 'automazioni',
};
const startView = (v?: string): ViewId =>
  VIEW_ALIAS[v || ''] || (VIEWS.some((x) => x.id === v) ? (v as ViewId) : 'casa');

const remember = (key: string, value?: string): string | null => {
  try {
    if (value !== undefined) localStorage.setItem(`casa-panel:${key}`, value);
    return localStorage.getItem(`casa-panel:${key}`);
  } catch {
    return null;
  }
};

export class CasaPanel extends LitElement {
  static styles = styles;

  @property({ attribute: false }) hass?: Hass;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) panel?: { config?: PanelConfig; url_path?: string };

  @state() view: ViewId = 'casa';
  @state() room = '';
  @state() todoItems?: { uid: string; summary: string; status: string }[];
  @state() confirming?: string;
  private started = false;
  private idleTimer?: number;
  private confirmTimer?: number;
  private todoStamp = '';
  @state() deviceFilter = 'tutte';
  @state() toast?: { text: string; error?: boolean };
  @state() forecast: ForecastDay[] = [];
  @state() week?: WeekDay[] | 'error';
  @state() activity?: ActivityItem[] | 'error';
  @state() tick = 0;
  @state() alarmCode = '';
  /** Valori di luminosità mentre l'utente trascina lo slider. */
  @state() dragging: Record<string, number> = {};

  private toastTimer?: number;
  private resizeObs?: ResizeObserver;
  private place = () => {
    const r = this.getBoundingClientRect();
    this.style.setProperty('--panel-center', `${r.left + r.width / 2}px`);
    this.style.setProperty('--panel-width', `${r.width}px`);
  };
  private camTimer?: number;
  private unsubForecast?: () => Promise<void>;
  private weekLoadedAt = 0;
  private activityLoadedAt = 0;

  /** Chiave per ricordare vista e stanza separatamente per ogni pannello (Casa, Pannello…). */
  private key(k: string) {
    return `${this.panel?.url_path || 'casa'}:${k}`;
  }

  get config(): PanelConfig {
    return this.panel?.config || {};
  }

  get devices(): Device[] {
    return this.hass ? devicesOf(this.hass, this.config) : [];
  }

  get roomId(): string {
    const rooms = this.config.rooms || [];
    if (rooms.some((r, i) => roomIdOf(r, i) === this.room)) return this.room;
    return rooms.length ? roomIdOf(rooms[0], 0) : '';
  }

  connectedCallback(): void {
    super.connectedCallback();
    // In Home Assistant il pannello sta a destra della barra laterale: la barra in basso va centrata sul pannello.
    this.resizeObs = new ResizeObserver(this.place);
    this.resizeObs.observe(this);
    window.addEventListener('resize', this.place);
    this.place();
    this.camTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible') this.tick++;
    }, 10000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this.camTimer);
    window.clearTimeout(this.idleTimer);
    this.resizeObs?.disconnect();
    window.removeEventListener('resize', this.place);
    this.unsubForecast?.();
    this.unsubForecast = undefined;
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has('panel') && this.panel && !this.started) {
      this.started = true;
      const c = this.config;
      this.view = startView(remember(this.key('view')) || c.start_view);
      this.room = remember(this.key('room')) || c.start_room || '';
      // Con ?kiosk nell'indirizzo (tablet a muro) nasconde la barra laterale di Home Assistant.
      if (new URLSearchParams(location.search).has('kiosk')) {
        this.dispatchEvent(new CustomEvent('hass-dock-sidebar', { detail: { dock: 'always_hidden' }, bubbles: true, composed: true }));
      }
      if (c.return_after) {
        const reset = () => this.armIdle();
        for (const ev of ['pointerdown', 'keydown', 'wheel']) this.addEventListener(ev, reset, { passive: true });
        this.armIdle();
      }
    }
    if (this.hass && this.config.todo) {
      const t = this.hass.states[todoId(this.config)!];
      const stamp = t ? `${t.state}|${t.last_updated}` : '';
      if (stamp !== this.todoStamp) {
        this.todoStamp = stamp;
        this.loadTodo();
      }
    }
    if (changed.has('panel')) {
      const c = this.config;
      if (c.accent) this.style.setProperty('--accent', c.accent);
      this.toggleAttribute('no-blur', c.blur === false);
    }
    if (this.hass && !this.unsubForecast && this.config.weather && this.isConnected) this.subscribeForecast();
    if (this.hass && this.view === 'energia' && Date.now() - this.weekLoadedAt > 30 * 60e3) {
      this.weekLoadedAt = Date.now();
      loadWeek(this).then((w) => (this.week = w));
    }
    if (this.hass && this.view === 'sicurezza' && Date.now() - this.activityLoadedAt > 60e3) {
      this.activityLoadedAt = Date.now();
      loadActivity(this).then((a) => (this.activity = a));
    }
  }

  private subscribeForecast() {
    const entity = this.config.weather!;
    this.unsubForecast = async () => {};
    this.hass!.connection.subscribeMessage<{ forecast: ForecastDay[] }>(
      (msg) => (this.forecast = msg.forecast || []),
      { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: entity },
    )
      .then((unsub) => (this.unsubForecast = unsub))
      .catch(() => (this.forecast = []));
  }

  // ---------- azioni condivise dalle viste ----------

  notify(text: string, error = false) {
    this.toast = { text, error };
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => (this.toast = undefined), 3200);
  }

  /** Esegue un'azione su Home Assistant e mostra l'esito nel toast. */
  async act(fn: () => Promise<string | void>) {
    try {
      const msg = await fn();
      if (msg) this.notify(msg);
    } catch (err: any) {
      this.notify(t.failed(err?.message || err), true);
    }
  }

  /** Ritorno automatico alla vista iniziale dopo un periodo senza tocchi. */
  private armIdle() {
    const secs = this.config.return_after;
    if (!secs) return;
    window.clearTimeout(this.idleTimer);
    this.idleTimer = window.setTimeout(() => {
      const c = this.config;
      this.view = startView(c.start_view);
      if (c.start_room) this.room = c.start_room;
      this.deviceFilter = 'tutte';
      window.scrollTo?.({ top: 0 });
    }, secs * 1000);
  }

  async loadTodo() {
    const id = todoId(this.config);
    if (!id || !this.hass) return;
    try {
      const res = await this.hass.callWS<{ items: { uid: string; summary: string; status: string }[] }>({ type: 'todo/item/list', entity_id: id });
      this.todoItems = res.items;
    } catch {
      this.todoItems = [];
    }
  }

  /** Prima pressione: chiede conferma; seconda entro 4 secondi: esegue. */
  confirmOr(id: string, run: () => void) {
    if (this.confirming === id) {
      this.confirming = undefined;
      window.clearTimeout(this.confirmTimer);
      run();
      return;
    }
    this.confirming = id;
    window.clearTimeout(this.confirmTimer);
    this.confirmTimer = window.setTimeout(() => (this.confirming = undefined), 4000);
  }

  setView(v: ViewId) {
    this.view = v;
    remember(this.key('view'), v);
    this.renderRoot.querySelector('.page')?.scrollIntoView?.({ block: 'start' });
    window.scrollTo?.({ top: 0 });
  }

  setRoom(id: string) {
    this.room = id;
    remember(this.key('room'), id);
  }

  private toggleMenu() {
    this.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true }));
  }

  // ---------- render ----------

  private renderHeader() {
    const c = this.config;
    const hass = this.hass!;
    const solar = watts(hass, c.energy?.solar_power);
    const alarm = c.alarm ? hass.states[c.alarm] : undefined;
    const alarmColor: Record<string, string> = {
      armed_home: 'var(--ok)',
      armed_night: 'var(--ok)',
      armed_away: 'var(--warn)',
      armed_vacation: 'var(--warn)',
      arming: 'var(--accent)',
      pending: 'var(--accent)',
      triggered: '#ff5a4f',
    };
    const aLabel = alarm ? t.alarmShort[alarm.state] || alarm.state : '';
    const aColor = alarm ? alarmColor[alarm.state] || 'var(--ink-2)' : '';
    return html`<header>
      <div class="brand">
        ${this.narrow
          ? html`<button class="icon-btn" aria-label=${t.openMenu} @click=${this.toggleMenu}>
              ${icon('menu', 20)}
            </button>`
          : nothing}
        ${c.clock ? this.renderClock() : html`<div>
              <h1>${c.title || t.defaultTitle}</h1>
              ${c.subtitle ? html`<p>${c.subtitle}</p>` : nothing}
              ${this.renderMenu()}
            </div>`}
      </div>
      <div class="pills">
        ${(c.people || []).map((id) => {
          const e = hass.states[id];
          if (!e) return nothing;
          const home = e.state === 'home';
          const where = home ? t.personHome : e.state === 'not_home' ? t.personAway : e.state;
          return html`<div class="pill">
            <span class="dot" style="background: ${home ? 'var(--ok)' : 'var(--ink-2)'}"></span>${e.attributes.friendly_name || id} ${where}
          </div>`;
        })}
        ${solar !== undefined
          ? html`<div class="pill" style="color: var(--ink)">
              <span style="color: var(--accent); display: flex">${icon('sun', 18)}</span>${solar >= 10 ? t.fromSun(fmtPower(solar)) : t.noSun}
            </div>`
          : nothing}
        ${alarm && !isUnavailable(alarm)
          ? html`<button class="pill" @click=${() => this.setView('sicurezza')}>
              <span class="dot" style="background: ${aColor}"></span>${t.alarmPill(aLabel)}
            </button>`
          : nothing}
      </div>
    </header>`;
  }

  private renderMenu() {
    const id = this.config.menu;
    const e = id ? this.hass!.states[id] : undefined;
    if (!e || isUnavailable(e) || !e.state.trim()) return nothing;
    return html`<p class="menu">${e.state}</p>`;
  }

  private renderClock() {
    void this.tick; // si aggiorna a ogni giro del timer
    const now = new Date();
    const time = now.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' });
    const d = now.toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' });
    const date = d.charAt(0).toUpperCase() + d.slice(1);
    return html`<div class="clock">
      <h1>${time}</h1>
      <p>${date}</p>
      ${this.renderMenu()}
    </div>`;
  }

  private renderView() {
    switch (this.view) {
      case 'dispositivi':
        return renderDevices(this);
      case 'energia':
        return renderEnergy(this);
      case 'sicurezza':
        return renderSecurity(this);
      case 'automazioni':
        return renderAutomations(this);
      default:
        return renderHome(this);
    }
  }

  render() {
    setLanguage(this.config?.language || this.hass?.locale?.language || this.hass?.language || navigator.language);
    if (!this.hass) return html`<div class="page"><p class="empty">${t.connecting}</p></div>`;
    const bg = this.config.background;
    return html`
      <div class="bg ${bg ? 'photo' : ''}" style=${bg ? `background-image: url("${bg}")` : ''}></div>
      <div class="page">${this.renderHeader()} ${this.renderView()}</div>
      <nav aria-label=${t.sections}>
        ${VIEWS.map(
          (v) => html`<button aria-current=${this.view === v.id ? 'page' : 'false'} @click=${() => this.setView(v.id)}>
            ${icon(v.icon, 20)}<span>${v.name()}</span>
          </button>`,
        )}
      </nav>
      ${this.toast
        ? html`<div class="toast ${this.toast.error ? 'err' : ''}" role="status">
            ${this.toast.error ? nothing : icon('check', 18)}${this.toast.text}
          </div>`
        : nothing}
    `;
  }
}

if (!customElements.get('casa-panel')) customElements.define('casa-panel', CasaPanel);

declare global {
  interface HTMLElementTagNameMap {
    'casa-panel': CasaPanel;
  }
}
