import { html, nothing } from 'lit';
import type { CasaPanel } from '../casa-panel';
import { roomIdOf, kindOf } from '../ha';
import { alarmCard, alertsCard, climateCard, deviceCard, openingsCard, scenesCard, solarCard, todoCard, weatherCard } from './cards';

export function renderHome(p: CasaPanel) {
  const rooms = p.config.rooms || [];
  if (!rooms.length) {
    return html`<div class="glass empty">
      Nessuna stanza configurata.<br />Aggiungi <code>rooms</code> nella configurazione del pannello (vedi il README).
    </div>`;
  }
  const current = p.roomId;
  const room = rooms.find((r, i) => roomIdOf(r, i) === current)!;
  const devices = p.devices.filter((d) => d.roomId === current);
  // In alto i dispositivi controllabili, in fondo telecamere e sensori.
  const order = (k: string) => (k === 'camera' ? 3 : k === 'sensor' || k === 'opening' || k === 'motion' ? 2 : 1);
  const sorted = [...devices].sort((a, b) => order(kindOf(p.hass!, a.entity)) - order(kindOf(p.hass!, b.entity)));
  return html`
    <div class="chips" role="group" aria-label="Stanze">
      ${rooms.map((r, i) => {
        const id = roomIdOf(r, i);
        return html`<button class="chip" aria-pressed=${id === current ? 'true' : 'false'} @click=${() => p.setRoom(id)}>
          ${r.name}
        </button>`;
      })}
    </div>
    <div class="layout">
      <div class="main">
        ${alertsCard(p)} ${room.climate ? climateCard(p, room.climate) : nothing}
        ${sorted.length
          ? html`<div class="grid">${sorted.map((d) => deviceCard(p, d))}</div>`
          : html`<div class="glass empty">Nessun dispositivo in ${room.name}.</div>`}
        ${scenesCard(p, 'Scene e controlli rapidi')}
      </div>
      <div class="side">${solarCard(p)} ${weatherCard(p)} ${todoCard(p)} ${alarmCard(p)} ${openingsCard(p)}</div>
    </div>
  `;
}
