import { html, nothing } from 'lit';
import type { CasaPanel } from '../casa-panel';
import { fmt, fmtKwh, fmtPower, isEstimated, kwh, nameOf, watts } from '../ha';
import { locale, t } from '../i18n';

export interface WeekDay {
  label: string;
  used?: number;
  solar?: number;
}

interface StatRow {
  start: number | string;
  change?: number | null;
}

/** Reads house consumption and solar production for the last 7 days from HA statistics. */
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
      days.push({ label: d.toLocaleDateString(locale(), { weekday: 'short' }).replace('.', '') });
    }
    const put = (id: string | undefined, key: 'used' | 'solar') => {
      if (!id) return;
      for (const row of res[id] || []) {
        const ts = typeof row.start === 'number' ? row.start : Date.parse(row.start);
        const idx = Math.round((ts - start.getTime()) / 864e5);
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
    return html`<p class="muted">${t.weekHint}</p>`;
  }
  if (p.week === undefined) return html`<p class="muted">${t.loadingStats}</p>`;
  if (p.week === 'error') return html`<p class="muted">${t.statsUnavailable}</p>`;
  const max = Math.max(1, ...p.week.flatMap((d) => [d.used || 0, d.solar || 0]));
  const label = p.week
    .map((d) => t.weekAria(d.label, fmtKwh(d.used), fmtKwh(d.solar)))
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
  const houseEst = isEstimated(hass, en.house_power, en.house_estimated);
  let grid = watts(hass, en.grid_power);
  // A grid value worked out from an estimated consumption is an estimate too.
  const gridEst = grid === undefined && houseEst;
  if (grid === undefined && solar !== undefined && house !== undefined) grid = house - solar;
  const usedToday = kwh(hass, en.house_today);
  const solarToday = kwh(hass, en.solar_today);
  // Share of the current consumption covered by solar.
  const selfShare = solar !== undefined && house ? Math.min(100, Math.round((Math.min(solar, house) / house) * 100)) : undefined;

  // Power sensors that are not a room's device (fridge, base load).
  const extra = (en.consumers || []).map((c) => {
    const cc = typeof c === 'string' ? { entity: c } : c;
    return {
      name: nameOf(hass, cc.entity, cc.name),
      room: cc.label || '',
      w: watts(hass, cc.entity),
      est: isEstimated(hass, cc.entity, cc.estimated),
    };
  });
  const consumers = p.devices
    .filter((d) => d.power)
    .map((d) => ({ name: d.name, room: d.room, w: watts(hass, d.power), est: !!d.estimated }))
    .concat(extra)
    .filter((d) => (d.w || 0) > 0.5)
    .sort((a, b) => (b.w || 0) - (a.w || 0));
  const sumOf = (est: boolean) => consumers.filter((d) => d.est === est).reduce((sum, d) => sum + (d.w || 0), 0);
  const measured = sumOf(false);
  const estimated = sumOf(true);
  const nEst = consumers.filter((d) => d.est).length;
  const nMeas = consumers.length - nEst;
  const pct = (w: number) => fmt(Math.min(100, (w / (house || 1)) * 100), 0);

  if (!en.solar_power && !en.house_power && !consumers.length) {
    return html`<div class="section-head"><h2>${t.navEnergy}</h2></div>
      <div class="glass empty">${t.noEnergy}<br />${t.noEnergyHint}</div>`;
  }

  return html`
    <div class="section-head">
      <h2>${t.navEnergy}</h2>
      <span class="muted">${en.peak ? t.plant(en.peak) : ''}</span>
    </div>
    <div class="kpis">
      <div class="kpi" style="background: var(--tint-switch)">
        ${t.consumption}<b>${fmtPower(house, houseEst)}</b>${[nMeas ? t.nMeasured(nMeas) : '', nEst ? t.nEstimated(nEst) : ''].filter(Boolean).join(' · ')}
      </div>
      <div class="kpi" style="background: var(--accent)">
        ${t.sun}<b>${fmtPower(solar)}</b>${solarToday !== undefined ? t.today(fmtKwh(solarToday)) : ''}
      </div>
      <div class="kpi" style="background: var(--tint-wash)">
        ${grid === undefined ? t.gridTitle : grid > 0 ? t.fromGridTitle : t.toGridTitle}<b>${fmtPower(grid, gridEst)}</b>${usedToday !== undefined
          ? t.usedToday(fmtKwh(usedToday))
          : ''}
      </div>
    </div>
    <div class="layout">
      <div class="main">
        <div class="glass panel">
          <div class="panel-head" style="flex-wrap: wrap">
            <h3>${t.last7}</h3>
            <div class="legend">
              ${en.house_total ? html`<span><i style="background: #8f98a8"></i>${t.consumption}</span>` : nothing}
              ${en.solar_total ? html`<span><i style="background: var(--accent)"></i>${t.sun}</span>` : nothing}
            </div>
          </div>
          ${weekChart(p)}
        </div>
      </div>
      <div class="side">
        ${selfShare !== undefined
          ? html`<div class="glass panel">
              <div class="panel-head">
                <h3>${t.solarShare}</h3>
                <span class="muted">${t.now}</span>
              </div>
              <div style="font-size: 36px; font-weight: 650">${houseEst ? '~' : ''}${selfShare}%</div>
              <div class="meter"><span style="width: ${selfShare}%"></span></div>
              <span class="muted">${t.solarShareText}</span>
            </div>`
          : nothing}
        <div class="glass panel">
          <div class="panel-head">
            <h3>${t.usingNow}</h3>
            ${house && (measured || estimated)
              ? html`<span class="muted">
                  ${[measured ? t.measuredPct(pct(measured)) : '', estimated ? t.estimatedPct(pct(estimated)) : ''].filter(Boolean).join(' · ')}
                </span>`
              : nothing}
          </div>
          ${consumers.length
            ? html`<div class="list">
                ${consumers.map(
                  (d) => html`<div class="item">
                    <span>${d.name} ${d.room ? html`<span class="muted">· ${d.room}</span>` : nothing}</span>
                    <span class="r" style="color: var(--ink); font-weight: 600">${fmtPower(d.w, d.est)}</span>
                  </div>`,
                )}
                ${house !== undefined && house - measured - estimated > 5
                  ? html`<div class="item">
                      <span>${t.other} <span class="muted">· ${t.notMeasured}</span></span>
                      <span class="r">${fmtPower(house - measured - estimated, houseEst)}</span>
                    </div>`
                  : nothing}
              </div>`
            : html`<p class="muted">${t.powerHint}</p>`}
        </div>
      </div>
    </div>
  `;
}
