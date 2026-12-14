import { html, nothing } from 'lit';
import type { CasaPanel } from '../casa-panel';
import { icon, weatherIcon } from '../icons';
import { locale, t } from '../i18n';
import {
  brightnessPct,
  canToggle,
  domainOf,
  entityIds,
  todoId,
  labelOf,
  fmt,
  fmtKwh,
  fmtPower,
  fmtTemp,
  hvacLabel,
  humidityDetail,
  deviceTimer,
  timerLabel,
  iconOf,
  isOn,
  isUnavailable,
  kindOf,
  isEstimated,
  kwh,
  fmtTime,
  nameOf,
  relTime,
  runAction,
  statusOf,
  supportsBrightness,
  toggle,
  watts,
  type Device,
} from '../ha';

const TINT: Record<string, string> = {
  light: 'var(--accent)',
  media: 'var(--tint-media)',
  switch: 'var(--tint-switch)',
  cover: 'var(--tint-cover)',
  climate: 'var(--tint-wash)',
  lock: 'var(--tint-media)',
  opening: 'var(--tint-media)',
  motion: 'var(--tint-media)',
};

function tintOf(p: CasaPanel, entity: string): string | undefined {
  const hass = p.hass!;
  const k = kindOf(hass, entity);
  if (k === 'opening' || k === 'motion') return hass.states[entity]?.state === 'on' ? TINT[k] : undefined;
  if (!isOn(hass, entity)) return undefined;
  if (k === 'switch' && iconOf(hass, entity) === 'wash') return 'var(--tint-wash)';
  return TINT[k];
}

export function switchButton(p: CasaPanel, entity: string, name: string) {
  const on = isOn(p.hass!, entity);
  return html`<button
    class="switch"
    aria-pressed=${on ? 'true' : 'false'}
    aria-label=${t.toggleLabel(name)}
    ?disabled=${isUnavailable(p.hass!.states[entity])}
    @click=${() => p.act(() => toggle(p.hass!, entity, name))}
  >
    <span></span>
  </button>`;
}

function brightness(p: CasaPanel, entity: string, name: string) {
  const e = p.hass!.states[entity];
  const value = p.dragging[entity] ?? brightnessPct(e);
  return html`<input
    type="range"
    min="1"
    max="100"
    .value=${String(value)}
    aria-label=${t.brightnessLabel(name)}
    @input=${(ev: Event) => (p.dragging = { ...p.dragging, [entity]: Number((ev.target as HTMLInputElement).value) })}
    @change=${(ev: Event) => {
      const pct = Number((ev.target as HTMLInputElement).value);
      p.act(async () => {
        await p.hass!.callService('light', 'turn_on', { brightness_pct: pct }, { entity_id: entity });
        const { [entity]: _, ...rest } = p.dragging;
        p.dragging = rest;
        return t.brightnessMsg(name, pct);
      });
    }}
  />`;
}

function coverButtons(p: CasaPanel, entity: string, name: string) {
  const call = (service: string, msg: string) => () =>
    p.act(async () => {
      await p.hass!.callService('cover', service, {}, { entity_id: entity });
      return `${name}: ${msg}`;
    });
  return html`<div class="mini-btns">
    <button aria-label=${t.coverOpen(name)} @click=${call('open_cover', t.msgCoverOpening)}>${icon('up', 18)}</button>
    <button aria-label=${t.coverStop(name)} @click=${call('stop_cover', t.msgCoverStopped)}>${icon('stop', 16)}</button>
    <button aria-label=${t.coverClose(name)} @click=${call('close_cover', t.msgCoverClosing)}>${icon('down', 18)}</button>
  </div>`;
}

export function cameraImage(p: CasaPanel, entity: string, name: string, room?: string) {
  const e = p.hass!.states[entity];
  const pic = e?.attributes.entity_picture as string | undefined;
  const src = pic ? `${pic}${pic.includes('?') ? '&' : '?'}t=${p.tick}` : '';
  return html`<div class="cam-img">
    ${src ? html`<img src=${src} alt=${t.lastImage(name)} loading="lazy" />` : nothing}
    <span class="tag"><span class="dot" style="background: ${isUnavailable(e) ? 'var(--ink-2)' : '#ff5a4f'}"></span>${name}</span>
    <span class="when">${isUnavailable(e) ? t.unreachable : room || ''}</span>
  </div>`;
}

/** Card di un dispositivo nella vista Casa: grande, colorata quando è acceso. */
export function deviceCard(p: CasaPanel, d: Device, opts: { showRoom?: boolean } = {}) {
  const hass = p.hass!;
  const e = hass.states[d.entity];
  const k = kindOf(hass, d.entity);
  if (k === 'camera') {
    return html`<div class="card glass wide" style="gap: 12px; min-height: 0">${cameraImage(p, d.entity, d.name, opts.showRoom ? d.room : '')}</div>`;
  }
  const tint = tintOf(p, d.entity);
  const power = watts(hass, d.power);
  const showSlider = k === 'light' && isOn(hass, d.entity) && supportsBrightness(e);
  return html`<div
    class="card glass ${tint ? 'tinted' : ''} ${isUnavailable(e) ? 'off-line' : ''}"
    style=${tint ? `--tint: ${tint}` : ''}
  >
    <div class="top">
      <span class="ico">${icon(iconOf(hass, d.entity), 22)}</span>
      ${canToggle(hass, d.entity) ? switchButton(p, d.entity, d.name) : nothing}
      ${k === 'cover' ? coverButtons(p, d.entity, d.name) : nothing}
      ${k === 'action'
        ? html`<button class="run" @click=${() => p.act(() => runAction(hass, d.entity, d.name))}>${t.run}</button>`
        : nothing}
    </div>
    <div>
      <div class="name">${d.name}</div>
      <div class="status">${opts.showRoom ? `${d.room} · ` : ''}${statusOf(hass, d.entity)}</div>
      ${showSlider ? brightness(p, d.entity, d.name) : nothing}
      ${power !== undefined && power > 0.5 ? html`<div class="status">${t.using(fmtPower(power, d.estimated))}</div>` : nothing}
    </div>
  </div>`;
}

/** Humidifier or dehumidifier, large at the top of the room: target humidity, modes and on/off. */
function humidityCard(p: CasaPanel, entity: string) {
  const hass = p.hass!;
  const e = hass.states[entity];
  const name = nameOf(hass, entity);
  if (!e) return html`<div class="glass climate"><p class="muted">${t.climateMissing(entity)}</p></div>`;
  const step = Number(e.attributes.target_humidity_step) || 5;
  const min = Number(e.attributes.min_humidity ?? 30);
  const max = Number(e.attributes.max_humidity ?? 80);
  const target = Number(e.attributes.humidity);
  const detail = humidityDetail(hass, entity);
  const off = e.state !== 'on';
  const down = isUnavailable(e) || Number.isNaN(target);
  const pct = (n: number) => `${fmt(n, 0)}%`;
  const set = (v: number) =>
    p.act(async () => {
      const h = Math.min(max, Math.max(min, Math.round(v / step) * step));
      await hass.callService('humidifier', 'set_humidity', { humidity: h }, { entity_id: entity });
      return t.humMsg(name, pct(h));
    });
  const modes: string[] = e.attributes.available_modes || [];
  const label = (m: string) => t.humModes[m] || m;
  const chip = (pressed: boolean, text: string, run: () => Promise<string>) =>
    html`<button aria-pressed=${pressed ? 'true' : 'false'} ?disabled=${isUnavailable(e)} @click=${() => p.act(run)}>
      ${text}
    </button>`;
  return html`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${name}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(target) ? '—' : pct(target)}</span>
          <span class="muted"
            >${isUnavailable(e) ? t.unreachable : off ? t.climateIsOff : t.humTarget}${detail ? ` · ${detail}` : ''}</span
          >
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${t.lowerHumidity} ?disabled=${down || target <= min} @click=${() => set(target - step)}>
          ${icon('minus', 22)}
        </button>
        <button aria-label=${t.raiseHumidity} ?disabled=${down || target >= max} @click=${() => set(target + step)}>
          ${icon('plus', 22)}
        </button>
      </div>
    </div>
    <div class="modes" role="group" aria-label=${t.modes}>
      ${chip(off, t.humOff, async () => {
        await hass.callService('humidifier', 'turn_off', {}, { entity_id: entity });
        return `${name}: ${t.humOff.toLowerCase()}`;
      })}
      ${modes.length
        ? modes.map((m) =>
            chip(!off && e.attributes.mode === m, label(m), async () => {
              if (off) await hass.callService('humidifier', 'turn_on', {}, { entity_id: entity });
              await hass.callService('humidifier', 'set_mode', { mode: m }, { entity_id: entity });
              return `${name}: ${label(m).toLowerCase()}`;
            }),
          )
        : chip(!off, t.humRunning, async () => {
            await hass.callService('humidifier', 'turn_on', {}, { entity_id: entity });
            return `${name}: ${t.humRunning.toLowerCase()}`;
          })}
    </div>
    ${timerSelect(p, entity, name)}
  </div>`;
}

/** Timer of the same device (for example "switch off in 3 hours"), as a compact drop-down. */
function timerSelect(p: CasaPanel, entity: string, name: string) {
  const hass = p.hass!;
  const id = deviceTimer(hass, entity);
  if (!id) return nothing;
  const e = hass.states[id];
  const options: string[] = e.attributes.options;
  const active = timerLabel(e.state) !== t.timerNone;
  return html`<label class="timer ${active ? 'active' : ''}">
    ${icon('clock', 18)} ${t.timer}
    <select
      .value=${e.state}
      ?disabled=${isUnavailable(e)}
      @change=${(ev: Event) => {
        const option = (ev.target as HTMLSelectElement).value;
        p.act(async () => {
          await hass.callService('select', 'select_option', { option }, { entity_id: id });
          return t.timerMsg(name, timerLabel(option));
        });
      }}
    >
      ${options.map((o) => html`<option value=${o} ?selected=${o === e.state}>${timerLabel(o)}</option>`)}
    </select>
  </label>`;
}

/** Climate (or humidifier) shown large at the top of the room. */
export function climateCard(p: CasaPanel, entity: string) {
  if (entity.startsWith('humidifier.')) return humidityCard(p, entity);
  const hass = p.hass!;
  const e = hass.states[entity];
  const name = nameOf(hass, entity);
  if (!e) return html`<div class="glass climate"><p class="muted">${t.climateMissing(entity)}</p></div>`;
  const step = Number(e.attributes.target_temp_step) || 0.5;
  const min = Number(e.attributes.min_temp ?? 16);
  const max = Number(e.attributes.max_temp ?? 30);
  const target = Number(e.attributes.temperature);
  const set = (t: number) =>
    p.act(async () => {
      const v = Math.min(max, Math.max(min, Math.round(t / step) * step));
      await hass.callService('climate', 'set_temperature', { temperature: v }, { entity_id: entity });
      return `${name}: ${fmtTemp(v)}`;
    });
  const modes: string[] = (e.attributes.hvac_modes || []).filter((m: string) => m !== 'heat_cool' || !(e.attributes.hvac_modes || []).includes('auto'));
  const off = e.state === 'off';
  return html`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${name}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(target) ? '—' : fmtTemp(target)}</span>
          <span class="muted">${off ? t.climateIsOff : t.climateSet}${e.attributes.current_temperature !== undefined
            ? html` · ${t.roomTemp(fmtTemp(e.attributes.current_temperature))}`
            : nothing}</span>
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${t.lowerTemp} ?disabled=${Number.isNaN(target)} @click=${() => set(target - step)}>
          ${icon('minus', 22)}
        </button>
        <button aria-label=${t.raiseTemp} ?disabled=${Number.isNaN(target)} @click=${() => set(target + step)}>
          ${icon('plus', 22)}
        </button>
      </div>
    </div>
    ${modes.length
      ? html`<div class="modes" role="group" aria-label=${t.modes}>
          ${modes.map(
            (m) => html`<button
              aria-pressed=${e.state === m ? 'true' : 'false'}
              @click=${() =>
                p.act(async () => {
                  await hass.callService('climate', 'set_hvac_mode', { hvac_mode: m }, { entity_id: entity });
                  return `${name}: ${hvacLabel(m).toLowerCase()}`;
                })}
            >
              ${hvacLabel(m)}
            </button>`,
          )}
        </div>`
      : nothing}
  </div>`;
}

export function solarCard(p: CasaPanel) {
  const hass = p.hass!;
  const en = p.config.energy;
  if (!en?.solar_power && !en?.house_power) return nothing;
  const solar = watts(hass, en.solar_power);
  const house = watts(hass, en.house_power);
  const houseEst = isEstimated(hass, en.house_power, en.house_estimated);
  let grid = watts(hass, en.grid_power);
  const gridEst = grid === undefined && houseEst;
  if (grid === undefined && solar !== undefined && house !== undefined) grid = house - solar;
  const today = kwh(hass, en.solar_today);
  return html`<div class="solar">
    <div class="panel-head">
      <h3>${t.solar}</h3>
      <span style="font-size: 13px">${en.peak || ''}</span>
    </div>
    <div style="display: flex; align-items: baseline; gap: 8px">
      <span style="font-size: 46px; font-weight: 650; line-height: 1">${solar === undefined ? '—' : fmtPower(solar).split(' ')[0]}</span>
      <span style="font-size: 16px">${solar === undefined ? '' : fmtPower(solar).split(' ')[1]} ${t.now}</span>
    </div>
    <div class="stats">
      <div><b>${fmtPower(house, houseEst)}</b>${t.houseUse}</div>
      <div><b>${fmtPower(grid, gridEst)}</b>${grid === undefined ? t.grid : grid > 0 ? t.fromGrid : t.toGrid}</div>
      ${today !== undefined ? html`<div><b>${fmtKwh(today)}</b>${t.producedToday}</div>` : nothing}
    </div>
  </div>`;
}

export function weatherCard(p: CasaPanel) {
  const hass = p.hass!;
  const id = p.config.weather;
  if (!id) return nothing;
  const e = hass.states[id];
  if (!e) return nothing;
  const days = p.forecast.slice(0, 4);
  const today = days[0];
  return html`<div class="glass panel">
    <div class="panel-head">
      <h3>${t.weather}</h3>
      <span class="muted">${e.attributes.friendly_name || ''}</span>
    </div>
    <div class="wx-now">
      <span style="color: var(--accent); display: flex">${icon(weatherIcon(e.state), 44)}</span>
      <b>${fmtTemp(e.attributes.temperature, 0)}</b>
      <span class="muted"
        >${t.conditions[e.state] || e.state}${today
          ? html`<br />max ${fmtTemp(today.temperature, 0)} · min ${fmtTemp(today.templow, 0)}`
          : nothing}</span
      >
    </div>
    ${days.length > 1
      ? html`<div class="wx-days">
          ${days.slice(1).concat(p.forecast.slice(4, 5)).slice(0, 4).map((d) => {
            const day = new Date(d.datetime).toLocaleDateString(locale(), { weekday: 'short' });
            return html`<div>
              <span class="muted" style="text-transform: capitalize">${day.replace('.', '')}</span>
              <span style="color: var(--accent); display: flex">${icon(weatherIcon(d.condition), 20)}</span>
              <b>${fmtTemp(d.temperature, 0)}</b>
              <span class="muted">${fmtTemp(d.templow, 0)}</span>
            </div>`;
          })}
        </div>`
      : nothing}
  </div>`;
}

export function alarmCard(p: CasaPanel) {
  const hass = p.hass!;
  const id = p.config.alarm;
  if (!id) return nothing;
  const e = hass.states[id];
  if (!e) return html`<div class="glass panel"><p class="muted">${t.alarmMissing(id)}</p></div>`;
  const feat = Number(e.attributes.supported_features || 0);
  const modes: [string, string, string][] = [['disarmed', t.alarmOff, 'alarm_disarm']];
  if (feat & 1 || !feat) modes.push(['armed_home', t.alarmHome, 'alarm_arm_home']);
  if (feat & 4) modes.push(['armed_night', t.alarmNight, 'alarm_arm_night']);
  if (feat & 2 || !feat) modes.push(['armed_away', t.alarmAway, 'alarm_arm_away']);
  const needsCode = !!e.attributes.code_format;
  return html`<div class="glass panel">
    <div class="panel-head">
      <h3>${t.alarm}</h3>
      <span class="muted">${e.attributes.friendly_name || ''}</span>
    </div>
    ${needsCode
      ? html`<input
          class="pin"
          type="password"
          inputmode=${e.attributes.code_format === 'number' ? 'numeric' : 'text'}
          autocomplete="off"
          placeholder=${t.code}
          aria-label=${t.alarmCode}
          .value=${p.alarmCode}
          @input=${(ev: Event) => (p.alarmCode = (ev.target as HTMLInputElement).value)}
        />`
      : nothing}
    <div class="seg" role="group" aria-label=${t.alarmModes}>
      ${modes.map(
        ([state, label, service]) => html`<button
          aria-pressed=${e.state === state ? 'true' : 'false'}
          @click=${() =>
            p.act(async () => {
              const data: Record<string, unknown> = {};
              if (needsCode && p.alarmCode) data.code = p.alarmCode;
              await hass.callService('alarm_control_panel', service, data, { entity_id: id });
              p.alarmCode = '';
              return t.alarmMsg(label.toLowerCase());
            })}
        >
          ${label}
        </button>`,
      )}
    </div>
    <span class="muted">${t.alarmHint[e.state] || e.state}</span>
  </div>`;
}

export function openingsCard(p: CasaPanel) {
  const hass = p.hass!;
  const ids = entityIds(p.config.openings);
  if (!ids.length) return nothing;
  const open = ids.filter((id) => hass.states[id]?.state === 'on').length;
  return html`<div class="glass panel">
    <div class="panel-head">
      <h3>${t.openings}</h3>
      <span class="muted">${open ? t.nOpen(open) : t.allClosed}</span>
    </div>
    <div class="list">
      ${ids.map((id) => {
        const e = hass.states[id];
        const state = !e ? t.notFoundShort : isUnavailable(e) ? t.unreachableShort : e.state === 'on' ? t.open : t.closed;
        const color = e?.state === 'on' ? 'var(--warn)' : isUnavailable(e) ? 'var(--ink-2)' : 'var(--ok)';
        return html`<div class="item">
          <span>${labelOf(hass, p.config, id)}</span>
          <span class="r"><span class="dot" style="background: ${color}"></span>${state}</span>
        </div>`;
      })}
    </div>
  </div>`;
}

export function scenesCard(p: CasaPanel, title = t.scenes) {
  const hass = p.hass!;
  const scenes = p.config.scenes || [];
  const lights = p.devices.filter((d) => domainOf(d.entity) === 'light');
  const on = lights.filter((d) => isOn(hass, d.entity));
  if (!scenes.length && !lights.length) return nothing;
  return html`<div class="glass panel">
    <div class="panel-head"><h3>${title}</h3></div>
    <div class="scenes">
      ${scenes.map((s) => {
        const name = nameOf(hass, s.entity, s.name);
        const run = () => p.act(() => runAction(hass, s.entity, name));
        const asking = p.confirming === s.entity;
        return html`<button
          class=${asking ? 'confirming' : ''}
          @click=${() => (s.confirm ? p.confirmOr(s.entity, run) : run())}
        >
          ${asking ? `${s.confirm} ${t.tapAgain}` : name}
        </button>`;
      })}
      ${lights.length
        ? html`<button
            ?disabled=${!on.length}
            @click=${() =>
              p.act(async () => {
                await hass.callService('light', 'turn_off', {}, { entity_id: on.map((d) => d.entity) });
                return t.lightsOffMsg;
              })}
          >
            ${t.lightsOff} · ${on.length ? t.nLightsOn(on.length) : t.allLightsOff}
          </button>`
        : nothing}
    </div>
  </div>`;
}


const asList = (v?: string | string[]) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);

/** Avvisi che compaiono solo quando servono: elettrodomestici in funzione, sale finito, sportello aperto… */
export function alertsCard(p: CasaPanel) {
  const hass = p.hass!;
  const active = (p.config.alerts || []).filter((a) => {
    const e = hass.states[a.entity];
    if (!e) return false;
    const yes = asList(a.state);
    const no = asList(a.state_not);
    if (yes) return yes.includes(e.state);
    if (no) return !no.includes(e.state);
    return e.state === 'on';
  });
  if (!active.length) return nothing;
  return html`<div class="glass panel">
    <div class="panel-head"><h3>${t.alerts}</h3></div>
    <div class="alerts">
      ${active.map(
        (a) => html`<div class="alert ${a.level === 'warn' ? 'warn' : ''}">
          <span>${a.text}</span>
          ${a.detail && hass.states[a.detail] ? html`<b>${statusOf(hass, a.detail)}</b>` : nothing}
        </div>`,
      )}
    </div>
  </div>`;
}

/** Lista modificabile (todo.*), per esempio la spesa. */
export function todoCard(p: CasaPanel) {
  const hass = p.hass!;
  const id = todoId(p.config);
  if (!id) return nothing;
  const e = hass.states[id];
  if (!e) return html`<div class="glass panel"><p class="muted">${t.listMissing(id)}</p></div>`;
  const items = p.todoItems || [];
  const open = items.filter((i) => i.status === 'needs_action');
  const done = items.filter((i) => i.status === 'completed');
  const name = labelOf(hass, p.config, id);
  const add = (form: HTMLFormElement) => {
    const input = form.querySelector('input')!;
    const text = input.value.trim();
    if (!text) return;
    p.act(async () => {
      await hass.callService('todo', 'add_item', { item: text }, { entity_id: id });
      input.value = '';
      return t.added(text);
    });
  };
  const setStatus = (uid: string, status: string) =>
    p.act(async () => {
      await hass.callService('todo', 'update_item', { item: uid, status }, { entity_id: id });
    });
  return html`<div class="glass panel">
    <div class="panel-head">
      <h3>${name}</h3>
      <span class="muted">${open.length ? t.nToDo(open.length) : t.allDone}</span>
    </div>
    <form
      class="todo-add"
      @submit=${(ev: Event) => {
        ev.preventDefault();
        add(ev.target as HTMLFormElement);
      }}
    >
      <input type="text" placeholder=${t.addPlaceholder} aria-label=${t.addToList} enterkeyhint="done" />
      <button type="submit" aria-label=${t.add}>${icon('plus', 20)}</button>
    </form>
    ${p.todoItems === undefined
      ? html`<p class="muted">${t.loadingList}</p>`
      : html`<div class="list">
          ${open.map(
            (i) => html`<button class="todo-item" @click=${() => setStatus(i.uid, 'completed')}>
              <span class="box"></span>${i.summary}
            </button>`,
          )}
          ${done.slice(0, 5).map(
            (i) => html`<button class="todo-item done" @click=${() => setStatus(i.uid, 'needs_action')}>
              <span class="box">${icon('check', 16)}</span>${i.summary}
            </button>`,
          )}
        </div>`}
    ${done.length
      ? html`<button
          class="link-btn"
          @click=${() =>
            p.act(async () => {
              await hass.callService('todo', 'remove_completed_items', {}, { entity_id: id });
              return t.completedRemoved;
            })}
        >
          ${t.removeCompleted(done.length)}
        </button>`
      : nothing}
  </div>`;
}

const pageName = (url?: string) => {
  if (!url) return '';
  try {
    const u = new URL(url);
    return decodeURIComponent(u.pathname.replace(/^\/+|\/+$/g, '')) || u.host;
  } catch {
    return url;
  }
};

/** Schermi di casa: batteria, stato, ultimo contatto e comandi rapidi. */
export function screensSection(p: CasaPanel) {
  const hass = p.hass!;
  const screens = p.config.screens || [];
  if (!screens.length) return nothing;
  return html`<div class="glass panel">
    <div class="panel-head"><h3>${t.screens}</h3></div>
    <div class="screens">
      ${screens.map((sc) => {
        const st = (id?: string) => (id ? hass.states[id] : undefined);
        const bat = st(sc.battery);
        const level = bat && !isUnavailable(bat) ? Number(bat.state) : NaN;
        const plugged = sc.charging ? st(sc.charging)?.state === 'on' : !!bat?.attributes.charging;
        const ids = [sc.battery, sc.screen, sc.page, sc.last_seen].filter(Boolean) as string[];
        const offline = ids.length > 0 && ids.every((id) => isUnavailable(hass.states[id]));
        // Ultimo contatto e "fermo": solo fuori dalle ore di riposo.
        let seen = '';
        let stale = false;
        const ls = st(sc.last_seen);
        if (ls && !isUnavailable(ls)) {
          const at = new Date(ls.state);
          const mins = (Date.now() - at.getTime()) / 60000;
          const h = new Date().getHours();
          const [q0, q1] = sc.quiet_hours || [0, 0];
          const quiet = q0 !== q1 && (q0 > q1 ? h >= q0 || h < q1 : h >= q0 && h < q1);
          stale = !quiet && mins > (sc.stale_after || 60);
          const today = at.toDateString() === new Date().toDateString();
          seen = stale ? (today ? t.staleSince(fmtTime(ls.state)) : t.staleFrom(relTime(ls.state))) : t.updated(relTime(ls.state));
        }
        const scr = st(sc.screen);
        const parts = [
          offline ? t.unreachable : '',
          !offline && scr && !isUnavailable(scr) ? (scr.state === 'on' ? t.screenOn : t.screenOff) : '',
          !offline && sc.page ? pageName(st(sc.page)?.state) : '',
          seen,
        ].filter(Boolean);
        const low = Number.isFinite(level) && level < 20 && !plugged;
        // I pulsanti restano "unknown" finché non li premi: conta solo "unavailable".
        const canReload = !!sc.reload && !!st(sc.reload) && st(sc.reload)!.state !== 'unavailable';
        return html`<div class="screen ${stale || offline ? 'warn' : ''}">
          <div class="top" style="display: flex; align-items: center; gap: 12px">
            <span class="ico">${icon(sc.kind === 'kindle' ? 'ereader' : 'tablet', 22)}</span>
            <div style="min-width: 0; flex: 1">
              <div class="name">${sc.name}</div>
              <div class="muted">${parts.join(' · ') || '—'}</div>
            </div>
          </div>
          ${Number.isFinite(level)
            ? html`<div class="battery">
                <div class="meter" role="img" aria-label=${t.batteryAt(Math.round(level))}>
                  <span style="width: ${Math.max(2, Math.min(100, level))}%; background: ${low ? 'var(--warn)' : 'var(--ok)'}"></span>
                </div>
                <span><b>${Math.round(level)}%</b>${plugged ? html` · ${icon('bolt', 14)} ${t.charging}` : nothing}</span>
              </div>`
            : nothing}
          ${(scr && !isUnavailable(scr)) || canReload
            ? html`<div class="screen-acts">
                ${canReload
                  ? html`<button
                      class="run"
                      @click=${() =>
                        p.act(async () => {
                          await hass.callService('button', 'press', {}, { entity_id: sc.reload });
                          return t.panelReloaded(sc.name);
                        })}
                    >
                      ${icon('refresh', 16)} ${t.reload}
                    </button>`
                  : nothing}
                ${scr && !isUnavailable(scr)
                  ? html`<span style="display: flex; align-items: center; gap: 4px; margin-left: auto" class="muted"
                      >${t.screen} ${switchButton(p, sc.screen!, t.screenOf(sc.name))}</span
                    >`
                  : nothing}
              </div>`
            : nothing}
        </div>`;
      })}
    </div>
  </div>`;
}
