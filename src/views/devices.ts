import { html, nothing } from 'lit';
import type { CasaPanel } from '../casa-panel';
import { icon } from '../icons';
import {
  KIND_LABEL,
  canToggle,
  fmtPower,
  iconOf,
  isOn,
  isUnavailable,
  kindOf,
  roomIdOf,
  runAction,
  statusOf,
  watts,
} from '../ha';
import { screensSection, switchButton } from './cards';

export function renderDevices(p: CasaPanel) {
  const hass = p.hass!;
  const rooms = p.config.rooms || [];
  const all = p.devices;
  const shown = p.deviceFilter === 'tutte' ? all : all.filter((d) => d.roomId === p.deviceFilter);
  const active = all.filter((d) => isOn(hass, d.entity)).length;
  const offline = all.filter((d) => isUnavailable(hass.states[d.entity])).length;
  const filters: [string, string][] = [['tutte', 'Tutte le stanze'], ...rooms.map((r, i) => [roomIdOf(r, i), r.name] as [string, string])];

  return html`
    <div class="section-head">
      <h2>Dispositivi</h2>
      <span class="muted"
        >${all.length} in ${rooms.length} ${rooms.length === 1 ? 'stanza' : 'stanze'} · ${active} attivi${offline
          ? ` · ${offline} non raggiungibili`
          : ''}</span
      >
    </div>
    ${screensSection(p)}
    <div class="chips" role="group" aria-label="Filtra per stanza">
      ${filters.map(
        ([id, name]) => html`<button
          class="chip"
          aria-pressed=${p.deviceFilter === id ? 'true' : 'false'}
          @click=${() => (p.deviceFilter = id)}
        >
          ${name}
        </button>`,
      )}
    </div>
    ${shown.length
      ? html`<div class="grid">
          ${shown.map((d) => {
            const e = hass.states[d.entity];
            const k = kindOf(hass, d.entity);
            const on = isOn(hass, d.entity) || ((k === 'opening' || k === 'motion') && e?.state === 'on');
            const power = watts(hass, d.power);
            return html`<div class="card glass ${isUnavailable(e) ? 'off-line' : ''}" style="gap: 14px">
              <div class="top">
                <span class="ico" style=${on ? 'background: var(--accent); color: var(--on-tint)' : ''}>
                  ${icon(iconOf(hass, d.entity), 22)}
                </span>
                ${canToggle(hass, d.entity) ? switchButton(p, d.entity, d.name) : nothing}
                ${k === 'action'
                  ? html`<button class="run" @click=${() => p.act(() => runAction(hass, d.entity, d.name))}>Avvia</button>`
                  : nothing}
              </div>
              <div>
                <div class="name">${d.name}</div>
                <div class="status">${d.room} · ${KIND_LABEL[k]}</div>
              </div>
              <div class="meta">
                <span class="muted">${statusOf(hass, d.entity)}</span>
                ${d.power ? html`<b>${fmtPower(power)}</b>` : nothing}
              </div>
            </div>`;
          })}
        </div>`
      : html`<div class="glass empty">Nessun dispositivo in questa stanza.</div>`}
  `;
}
