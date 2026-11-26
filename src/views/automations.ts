import { html } from 'lit';
import type { CasaPanel } from '../casa-panel';
import { icon } from '../icons';
import { isUnavailable, nameOf, relTime, runAction } from '../ha';
import { scenesCard } from './cards';

export function renderAutomations(p: CasaPanel) {
  const hass = p.hass!;
  const cfg = p.config.automations;
  const ids =
    cfg === 'all' || cfg === undefined
      ? Object.keys(hass.states)
          .filter((id) => id.startsWith('automation.'))
          .sort((a, b) => nameOf(hass, a).localeCompare(nameOf(hass, b), 'it'))
      : cfg;
  const active = ids.filter((id) => hass.states[id]?.state === 'on').length;

  return html`
    <div class="section-head">
      <h2>Automazioni</h2>
      <span class="muted">${ids.length ? `${active} attive su ${ids.length}` : ''}</span>
    </div>
    ${scenesCard(p)}
    ${ids.length
      ? html`<div class="list" style="gap: 10px">
          ${ids.map((id) => {
            const e = hass.states[id];
            const name = nameOf(hass, id);
            const on = e?.state === 'on';
            return html`<div class="glass auto ${isUnavailable(e) ? 'off-line' : ''}">
              <div class="txt">
                <b>${name}</b>
                <span class="muted">${!e ? `Entità ${id} non trovata` : `Ultima esecuzione: ${relTime(e.attributes.last_triggered)}`}</span>
              </div>
              <div class="acts">
                <button
                  class="icon-btn"
                  aria-label="Esegui adesso: ${name}"
                  ?disabled=${!e}
                  @click=${() => p.act(() => runAction(hass, id, name))}
                >
                  ${icon('play', 18)}
                </button>
                <button
                  class="switch"
                  aria-pressed=${on ? 'true' : 'false'}
                  aria-label="Attiva o disattiva: ${name}"
                  ?disabled=${!e}
                  @click=${() =>
                    p.act(async () => {
                      await hass.callService('automation', on ? 'turn_off' : 'turn_on', {}, { entity_id: id });
                      return `${name}: ${on ? 'disattivata' : 'attivata'}`;
                    })}
                >
                  <span></span>
                </button>
              </div>
            </div>`;
          })}
        </div>`
      : html`<div class="glass empty">Nessuna automazione in Home Assistant.</div>`}
  `;
}
