import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { styles } from './styles';
import { icon, type IconName } from './icons';
import type { ForecastDay, Hass, PanelConfig, ViewId } from './types';
import { devicesOf, fmtPower, isUnavailable, roomIdOf, watts, type Device } from './ha';
import { renderHome } from './views/home';
import { renderDevices } from './views/devices';
import { renderEnergy, loadWeek, type WeekDay } from './views/energy';
import { renderSecurity, loadActivity, type ActivityItem } from './views/security';
import { renderAutomations } from './views/automations';

const VIEWS: { id: ViewId; name: string; icon: IconName }[] = [
  { id: 'casa', name: 'Casa', icon: 'home' },
  { id: 'dispositivi', name: 'Dispositivi', icon: 'plug' },
  { id: 'energia', name: 'Energia', icon: 'bolt' },
  { id: 'sicurezza', name: 'Sicurezza', icon: 'shield' },
  { id: 'automazioni', name: 'Automazioni', icon: 'sliders' },
];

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
  @property({ attribute: false }) panel?: { config?: PanelConfig };

  @state() view: ViewId = (remember('view') as ViewId) || 'casa';
  @state() room = remember('room') || '';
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
    this.resizeObs?.disconnect();
    window.removeEventListener('resize', this.place);
    this.unsubForecast?.();
    this.unsubForecast = undefined;
  }

  protected updated(changed: PropertyValues): void {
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
      this.notify(`Non riuscito: ${err?.message || err}`, true);
    }
  }

  setView(v: ViewId) {
    this.view = v;
    remember('view', v);
    this.renderRoot.querySelector('.page')?.scrollIntoView?.({ block: 'start' });
    window.scrollTo?.({ top: 0 });
  }

  setRoom(id: string) {
    this.room = id;
    remember('room', id);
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
    const alarmText: Record<string, [string, string]> = {
      disarmed: ['spento', 'var(--ink-2)'],
      armed_home: ['in casa', 'var(--ok)'],
      armed_night: ['notte', 'var(--ok)'],
      armed_away: ['fuori', 'var(--warn)'],
      armed_vacation: ['vacanza', 'var(--warn)'],
      arming: ['in attivazione', 'var(--accent)'],
      pending: ['in attesa', 'var(--accent)'],
      triggered: ['SCATTATO', '#ff5a4f'],
    };
    const [aLabel, aColor] = alarm ? alarmText[alarm.state] || [alarm.state, 'var(--ink-2)'] : ['', ''];
    return html`<header>
      <div class="brand">
        ${this.narrow
          ? html`<button class="icon-btn" aria-label="Apri il menu di Home Assistant" @click=${this.toggleMenu}>
              ${icon('menu', 20)}
            </button>`
          : nothing}
        <div>
          <h1>${c.title || 'Casa'}</h1>
          ${c.subtitle ? html`<p>${c.subtitle}</p>` : nothing}
        </div>
      </div>
      <div class="pills">
        ${solar !== undefined
          ? html`<div class="pill" style="color: var(--ink)">
              <span style="color: var(--accent); display: flex">${icon('sun', 18)}</span>${solar >= 10 ? `${fmtPower(solar)} dal sole` : 'Sole: niente'}
            </div>`
          : nothing}
        ${alarm && !isUnavailable(alarm)
          ? html`<button class="pill" @click=${() => this.setView('sicurezza')}>
              <span class="dot" style="background: ${aColor}"></span>Allarme ${aLabel}
            </button>`
          : nothing}
      </div>
    </header>`;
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
    if (!this.hass) return html`<div class="page"><p class="empty">Connessione a Home Assistant…</p></div>`;
    const bg = this.config.background;
    return html`
      <div class="bg ${bg ? 'photo' : ''}" style=${bg ? `background-image: url("${bg}")` : ''}></div>
      <div class="page">${this.renderHeader()} ${this.renderView()}</div>
      <nav aria-label="Sezioni">
        ${VIEWS.map(
          (v) => html`<button aria-current=${this.view === v.id ? 'page' : 'false'} @click=${() => this.setView(v.id)}>
            ${icon(v.icon, 20)}<span>${v.name}</span>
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
