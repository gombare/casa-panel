import { html, nothing } from 'lit';
import type { CasaPanel } from '../casa-panel';
import { fmt, fmtKwh, fmtPower, kwh, watts } from '../ha';

export interface WeekDay {
  label: string;
  used?: number;
  solar?: number;
}

interface StatRow {
  start: number | string;
  change?: number | null;
}

/** Legge dalle statistiche di Home Assistant consumo e produzione degli ultimi 7 giorni. */
export async function loadWeek(p: CasaPanel): Promise<WeekDay[] | 'error'> {
  const en = p.config.energy || {};
  const ids = [en.house_total, en.solar_total].filter(Boolean) as string[];
  if (!ids.length) return [];
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - 6);
  try {
    const res = await p.hass!.callWS<Record<string, StatRow[]>>({
      type: 'recorder/statistics_during_period',
      start_time: start.toISOString(),
      end_time: new Date().toISOString(),
      statistic_ids: ids,
      period: 'day',
      types: ['change'],
      units: { energy: 'kWh' },
    });
    const days: WeekDay[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start.getTime());
      d.setDate(start.getDate() + i);
      days.push({ label: d.toLocaleDateString('it-IT', { weekday: 'short' }).replace('.', '') });
    }
    const put = (id: string | undefined, key: 'used' | 'solar') => {
      if (!id) return;
      for (const row of res[id] || []) {
        const t = typeof row.start === 'number' ? row.start : Date.parse(row.start);
        const idx = Math.round((t - start.getTime()) / 864e5);
        if (idx >= 0 && idx < 7 && row.change != null) days[idx][key] = row.change;
      }
    };
    put(en.house_total, 'used');
    put(en.solar_total, 'solar');
    return days;
  } catch {
    return 'error';
  }
}

function weekChart(p: CasaPanel) {
  const en = p.config.energy || {};
  if (!en.house_total && !en.solar_total) {
    return html`<p class="muted">
      Per il grafico aggiungi <code>house_total</code> e <code>solar_total</code> (contatori cumulativi in kWh) nella sezione
      <code>energy</code> della configurazione.
    </p>`;
  }
  if (p.week === undefined) return html`<p class="muted">Carico le statistiche…</p>`;
  if (p.week === 'error') return html`<p class="muted">Statistiche non disponibili.</p>`;
  const max = Math.max(1, ...p.week.flatMap((d) => [d.used || 0, d.solar || 0]));
  const label = p.week
    .map((d) => `${d.label}: consumo ${fmtKwh(d.used)}, sole ${fmtKwh(d.solar)}`)
    .join('; ');
  return html`<div class="bars" role="img" aria-label=${label}>
    ${p.week.map(
      (d) => html`<div class="day">
        <div class="pair">
          ${en.house_total ? html`<span style="height: ${((d.used || 0) / max) * 100}%; background: #8f98a8"></span>` : nothing}
          ${en.solar_total ? html`<span style="height: ${((d.solar || 0) / max) * 100}%; background: var(--accent)"></span>` : nothing}
        </div>
        <div class="lbl" style="text-transform: capitalize">${d.label}</div>
      </div>`,
    )}
  </div>`;
}

export function renderEnergy(p: CasaPanel) {
  const hass = p.hass!;
  const en = p.config.energy || {};
  const solar = watts(hass, en.solar_power);
  const house = watts(hass, en.house_power);
  let grid = watts(hass, en.grid_power);
  if (grid === undefined && solar !== undefined && house !== undefined) grid = house - solar;
  const usedToday = kwh(hass, en.house_today);
  const solarToday = kwh(hass, en.solar_today);
  // Quanta parte del consumo è coperta dal sole in questo momento.
  const selfShare = solar !== undefined && house ? Math.min(100, Math.round((Math.min(solar, house) / house) * 100)) : undefined;

  const consumers = p.devices
    .filter((d) => d.power)
    .map((d) => ({ ...d, w: watts(hass, d.power) }))
    .filter((d) => (d.w || 0) > 0.5)
    .sort((a, b) => (b.w || 0) - (a.w || 0));
  const measured = consumers.reduce((t, d) => t + (d.w || 0), 0);

  if (!en.solar_power && !en.house_power && !consumers.length) {
    return html`<div class="section-head"><h2>Energia</h2></div>
      <div class="glass empty">
        Nessun sensore di energia configurato.<br />Aggiungi la sezione <code>energy</code> nella configurazione del pannello.
      </div>`;
  }

  return html`
    <div class="section-head">
      <h2>Energia</h2>
      <span class="muted">${en.peak ? `Impianto ${en.peak}` : ''}</span>
    </div>
    <div class="kpis">
      <div class="kpi" style="background: var(--tint-switch)">
        Consumo<b>${fmtPower(house)}</b>${consumers.length ? `${consumers.length} dispositivi misurati` : ''}
      </div>
      <div class="kpi" style="background: var(--accent)">
        Sole<b>${fmtPower(solar)}</b>${solarToday !== undefined ? `${fmtKwh(solarToday)} oggi` : ''}
      </div>
      <div class="kpi" style="background: var(--tint-wash)">
        ${grid === undefined ? 'Rete' : grid > 0 ? 'Presi dalla rete' : 'Ceduti in rete'}<b>${fmtPower(grid)}</b>${usedToday !== undefined
          ? `${fmtKwh(usedToday)} consumati oggi`
          : ''}
      </div>
    </div>
    <div class="layout">
      <div class="main">
        <div class="glass panel">
          <div class="panel-head" style="flex-wrap: wrap">
            <h3>Ultimi 7 giorni</h3>
            <div class="legend">
              ${en.house_total ? html`<span><i style="background: #8f98a8"></i>Consumo</span>` : nothing}
              ${en.solar_total ? html`<span><i style="background: var(--accent)"></i>Sole</span>` : nothing}
            </div>
          </div>
          ${weekChart(p)}
        </div>
      </div>
      <div class="side">
        ${selfShare !== undefined
          ? html`<div class="glass panel">
              <div class="panel-head">
                <h3>Copertura dal sole</h3>
                <span class="muted">adesso</span>
              </div>
              <div style="font-size: 36px; font-weight: 650">${selfShare}%</div>
              <div class="meter"><span style="width: ${selfShare}%"></span></div>
              <span class="muted">del consumo di casa arriva dai pannelli.</span>
            </div>`
          : nothing}
        <div class="glass panel">
          <div class="panel-head">
            <h3>Chi consuma adesso</h3>
            ${house !== undefined && measured ? html`<span class="muted">${fmt(Math.min(100, (measured / house) * 100), 0)}% misurato</span>` : nothing}
          </div>
          ${consumers.length
            ? html`<div class="list">
                ${consumers.map(
                  (d) => html`<div class="item">
                    <span>${d.name} <span class="muted">· ${d.room}</span></span>
                    <span class="r" style="color: var(--ink); font-weight: 600">${fmtPower(d.w)}</span>
                  </div>`,
                )}
                ${house !== undefined && house - measured > 5
                  ? html`<div class="item">
                      <span>Altro <span class="muted">· non misurato</span></span>
                      <span class="r">${fmtPower(house - measured)}</span>
                    </div>`
                  : nothing}
              </div>`
            : html`<p class="muted">Aggiungi <code>power</code> ai dispositivi per vedere chi consuma.</p>`}
        </div>
      </div>
    </div>
  `;
}
