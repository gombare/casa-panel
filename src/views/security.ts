import { html } from 'lit';
import type { CasaPanel } from '../casa-panel';
import { entityIds, fmtTime, kindOf, labelOf } from '../ha';
import { alarmCard, cameraImage, openingsCard } from './cards';
import { t } from '../i18n';

export interface ActivityItem {
  when: number;
  text: string;
}

interface LogbookRow {
  when: number;
  entity_id?: string;
  name?: string;
  state?: string;
  message?: string;
}

/** Eventi di oggi su allarme, aperture e sensori di movimento, dal logbook di Home Assistant. */
export async function loadActivity(p: CasaPanel): Promise<ActivityItem[] | 'error'> {
  const hass = p.hass!;
  const motion = p.devices.filter((d) => kindOf(hass, d.entity) === 'motion').map((d) => d.entity);
  const ids = [...new Set([p.config.alarm, ...entityIds(p.config.openings), ...motion].filter(Boolean) as string[])];
  if (!ids.length) return [];
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  try {
    const rows = await hass.callWS<LogbookRow[]>({
      type: 'logbook/get_events',
      start_time: start.toISOString(),
      entity_ids: ids,
    });
    return rows
      .filter((r) => r.entity_id && r.state)
      .map((r) => {
        const id = r.entity_id!;
        const name = labelOf(hass, p.config, id);
        let text: string;
        if (id === p.config.alarm) text = t.alarmIs(t.alarmLog[r.state!] || r.state!);
        else if (kindOf(hass, id) === 'motion') text = r.state === 'on' ? t.motionAt(name) : '';
        else text = r.state === 'on' ? t.openedLog(name) : t.closedLog(name);
        return { when: r.when * 1000, text };
      })
      .filter((a) => a.text)
      .sort((a, b) => b.when - a.when)
      .slice(0, 30);
  } catch {
    return 'error';
  }
}

export function renderSecurity(p: CasaPanel) {
  const hass = p.hass!;
  const cams = p.config.cameras ? entityIds(p.config.cameras) : p.devices.filter((d) => kindOf(hass, d.entity) === 'camera').map((d) => d.entity);
  const roomOf = (id: string) => p.devices.find((d) => d.entity === id)?.room;
  const openCount = entityIds(p.config.openings).filter((id) => hass.states[id]?.state === 'on').length;
  const alarm = p.config.alarm ? hass.states[p.config.alarm] : undefined;

  return html`
    <div class="section-head">
      <h2>${t.security}</h2>
      <span class="muted"
        >${alarm ? `${t.alarmIs(t.alarmLog[alarm.state] || alarm.state)} · ` : ''}${t.nCameras(cams.length)}${p.config.openings
          ? ` · ${openCount ? t.nOpen(openCount) : t.allClosed}`
          : ''}</span
      >
    </div>
    <div class="layout">
      <div class="main">
        ${cams.length
          ? html`<div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr))">
              ${cams.map((id) => cameraImage(p, id, labelOf(hass, p.config, id), roomOf(id)))}
            </div>`
          : html`<div class="glass empty">${t.noCameras}</div>`}
        <div class="glass panel">
          <div class="panel-head"><h3>${t.todayActivity}</h3></div>
          ${p.activity === undefined
            ? html`<p class="muted">${t.loadingEvents}</p>`
            : p.activity === 'error'
              ? html`<p class="muted">${t.logUnavailable}</p>`
              : p.activity.length
                ? html`<div class="list">
                    ${p.activity.map(
                      (a) => html`<div class="item"><span>${a.text}</span><span class="r">${fmtTime(a.when)}</span></div>`,
                    )}
                  </div>`
                : html`<p class="muted">${t.noEvents}</p>`}
        </div>
      </div>
      <div class="side">${alarmCard(p)} ${openingsCard(p)}</div>
    </div>
  `;
}
