import type { DeviceConfig, Hass, HassEntity, PanelConfig, RoomConfig } from './types';
import type { IconName } from './icons';
import { locale, t } from './i18n';

export const domainOf = (entityId: string) => entityId.split('.')[0];

export const nameOf = (hass: Hass, entityId: string, fallback?: string) =>
  fallback || hass.states[entityId]?.attributes.friendly_name || entityId;

export const isUnavailable = (e?: HassEntity) => !e || e.state === 'unavailable' || e.state === 'unknown';

/** A power sensor is an estimate when Powercalc provides it, unless the configuration says otherwise. */
export const isEstimated = (hass: Hass, entityId?: string, override?: boolean) =>
  override ?? (!!entityId && hass.entities?.[entityId]?.platform === 'powercalc');

// ---------- numeri e unità, nel formato della lingua ----------

const nf = (digits: number) =>
  new Intl.NumberFormat(locale(), { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function fmt(value: number, digits = 1): string {
  return nf(digits).format(value);
}

/** Legge un sensore di potenza e lo restituisce in watt, qualunque sia l'unità. */
export function watts(hass: Hass, entityId?: string): number | undefined {
  const e = entityId ? hass.states[entityId] : undefined;
  if (isUnavailable(e)) return undefined;
  const v = Number(e!.state);
  if (Number.isNaN(v)) return undefined;
  const unit = String(e!.attributes.unit_of_measurement || 'W').toLowerCase();
  return unit === 'kw' ? v * 1000 : unit === 'mw' ? v * 1e6 : v;
}

/** Legge un sensore di energia e lo restituisce in kWh. */
export function kwh(hass: Hass, entityId?: string): number | undefined {
  const e = entityId ? hass.states[entityId] : undefined;
  if (isUnavailable(e)) return undefined;
  const v = Number(e!.state);
  if (Number.isNaN(v)) return undefined;
  const unit = String(e!.attributes.unit_of_measurement || 'kWh').toLowerCase();
  return unit === 'wh' ? v / 1000 : unit === 'mwh' ? v * 1000 : v;
}

export function fmtPower(w?: number, estimated = false): string {
  if (w === undefined) return '—';
  const a = Math.abs(w);
  return (estimated ? '~' : '') + (a >= 1000 ? `${fmt(a / 1000, 1)} kW` : `${fmt(a, 0)} W`);
}

export const fmtKwh = (v?: number) => (v === undefined ? '—' : `${fmt(v, 1)} kWh`);

export function fmtTemp(v: unknown, digits?: number): string {
  const n = Number(v);
  if (v === undefined || v === null || Number.isNaN(n)) return '—';
  const d = digits ?? (Number.isInteger(n) ? 0 : 1);
  return `${fmt(n, d)}°`;
}

export function fmtTime(iso: string | number): string {
  const d = typeof iso === 'number' ? new Date(iso) : new Date(iso);
  return d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' });
}

export function relTime(iso?: string): string {
  if (!iso) return t.never;
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return t.justNow;
  if (diff < 3600) return t.minAgo(Math.round(diff / 60));
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return t.todayAt(fmtTime(iso));
  const y = new Date(today.getTime() - 864e5);
  if (d.toDateString() === y.toDateString()) return t.yesterdayAt(fmtTime(iso));
  return t.dateAt(d.toLocaleDateString(locale(), { day: 'numeric', month: 'short' }), fmtTime(iso));
}

// ---------- dispositivi ----------

export type Kind =
  | 'light'
  | 'switch'
  | 'media'
  | 'cover'
  | 'climate'
  | 'camera'
  | 'opening'
  | 'motion'
  | 'sensor'
  | 'lock'
  | 'action'
  | 'other';

export interface Device {
  entity: string;
  name: string;
  room: string;
  roomId: string;
  power?: string;
  /** Whether `power` is an estimate. */
  estimated?: boolean;
}

const OPENING_CLASSES = ['door', 'window', 'garage_door', 'opening'];

export function kindOf(hass: Hass, entityId: string): Kind {
  const d = domainOf(entityId);
  const e = hass.states[entityId];
  switch (d) {
    case 'light':
      return 'light';
    case 'switch':
    case 'input_boolean':
    case 'fan':
    case 'humidifier':
      return 'switch';
    case 'media_player':
      return 'media';
    case 'cover':
      return 'cover';
    case 'climate':
    case 'water_heater':
      return 'climate';
    case 'camera':
      return 'camera';
    case 'lock':
      return 'lock';
    case 'binary_sensor': {
      const c = e?.attributes.device_class;
      if (OPENING_CLASSES.includes(c)) return 'opening';
      if (c === 'motion' || c === 'occupancy' || c === 'presence') return 'motion';
      return 'sensor';
    }
    case 'sensor':
      return 'sensor';
    case 'scene':
    case 'script':
    case 'button':
    case 'input_button':
      return 'action';
    default:
      return 'other';
  }
}

export function iconOf(hass: Hass, entityId: string): IconName {
  const k = kindOf(hass, entityId);
  const e = hass.states[entityId];
  const dc = e?.attributes.device_class;
  switch (k) {
    case 'light':
      return 'light';
    case 'media':
      return 'tv';
    case 'cover':
      return dc === 'garage' || dc === 'gate' ? 'garage' : 'window';
    case 'climate':
      return 'thermo';
    case 'camera':
      return 'cam';
    case 'opening':
      return dc === 'window' ? 'window' : dc === 'garage_door' ? 'garage' : 'door';
    case 'motion':
      return 'sensor';
    case 'lock':
      return 'lock';
    case 'action':
      return 'play';
    case 'switch':
      if (domainOf(entityId) === 'fan') return 'fan';
      if (domainOf(entityId) === 'humidifier') return 'drop';
      if (/lav|wash|dish|asciug|dryer/i.test(entityId + (e?.attributes.friendly_name || ''))) return 'wash';
      return 'plug';
    default:
      return 'sensor';
  }
}

/** Nome del tipo di dispositivo nella lingua corrente. */
export const kindLabel = (k: Kind) => t.kind[k];

/** Type of a single device, a bit more precise than its kind (a dehumidifier is not a plug). */
export function typeLabelOf(hass: Hass, entityId: string): string {
  if (domainOf(entityId) === 'humidifier') {
    return t.kind[hass.states[entityId]?.attributes.device_class === 'dehumidifier' ? 'dehumidifier' : 'humidifier'];
  }
  return kindLabel(kindOf(hass, entityId));
}

/** Il dispositivo è "attivo"? Decide colore della card e conteggi. */
export function isOn(hass: Hass, entityId: string): boolean {
  const e = hass.states[entityId];
  if (isUnavailable(e)) return false;
  const k = kindOf(hass, entityId);
  switch (k) {
    case 'cover':
      return e!.state === 'open' || e!.state === 'opening';
    case 'lock':
      return e!.state === 'unlocked';
    case 'media':
      return e!.state !== 'off' && e!.state !== 'standby';
    case 'climate':
      return e!.state !== 'off';
    case 'camera':
      return e!.state !== 'off';
    case 'sensor':
    case 'action':
    case 'other':
      return false;
    default:
      return e!.state === 'on';
  }
}

export function canToggle(hass: Hass, entityId: string): boolean {
  return ['light', 'switch', 'media', 'climate', 'lock'].includes(kindOf(hass, entityId));
}

export function supportsBrightness(e?: HassEntity): boolean {
  if (!e) return false;
  const modes: string[] = e.attributes.supported_color_modes || [];
  if (modes.length) return modes.some((m) => m !== 'onoff');
  return e.attributes.brightness !== undefined;
}

export function brightnessPct(e?: HassEntity): number {
  const b = e?.attributes.brightness;
  return b ? Math.max(1, Math.round((b / 255) * 100)) : 0;
}

export const hvacLabel = (m: string) => t.hvac[m] || m;

/** Another entity on the same device as `entityId` that matches `test`. */
function sameDevice(hass: Hass, entityId: string, test: (id: string, e: HassEntity) => boolean): string | undefined {
  const device = hass.entities?.[entityId]?.device_id;
  if (!device || !hass.entities) return undefined;
  return Object.keys(hass.entities).find(
    (id) => id !== entityId && hass.entities![id].device_id === device && !!hass.states[id] && test(id, hass.states[id]),
  );
}

/** A temperature sensor on the same device as `entityId` (for example the one built into a dehumidifier). */
export const deviceTemperature = (hass: Hass, entityId: string) =>
  sameDevice(hass, entityId, (id, e) => id.startsWith('sensor.') && e.attributes.device_class === 'temperature' && !isUnavailable(e));

/** A timer (select.* with "timer" in its ID or name) on the same device as `entityId`. */
export const deviceTimer = (hass: Hass, entityId: string) =>
  sameDevice(hass, entityId, (id, e) => id.startsWith('select.') && /timer/i.test(`${id} ${e.attributes.friendly_name || ''}`) && Array.isArray(e.attributes.options));

/** Readable label for a timer option: "cancel" → "none", "3h" → "3 hours". */
export function timerLabel(option: string): string {
  if (/^(cancel|off|none|0h?)$/i.test(option)) return t.timerNone;
  const h = option.match(/^(\d+)\s*h$/i);
  if (h) return t.hours(Number(h[1]));
  const m = option.match(/^(\d+)\s*(m|min)$/i);
  return m ? t.minutes(Number(m[1])) : option;
}

/** Current humidity and, when the device has one, its temperature: "humidity 41% · 25 °C". */
export function humidityDetail(hass: Hass, entityId: string): string {
  const e = hass.states[entityId];
  const parts: string[] = [];
  const cur = e?.attributes.current_humidity;
  if (cur !== undefined) parts.push(t.humidity(`${fmt(Number(cur), 0)}%`));
  const temp = deviceTemperature(hass, entityId);
  if (temp) parts.push(fmtTemp(hass.states[temp].state));
  return parts.join(' · ');
}

/** Testo di stato per la card, nella lingua corrente. */
export function statusOf(hass: Hass, entityId: string): string {
  const e = hass.states[entityId];
  if (!e) return t.entityNotFound;
  if (e.state === 'unavailable') return t.unreachable;
  if (e.state === 'unknown') return t.unknownState;
  const k = kindOf(hass, entityId);
  switch (k) {
    case 'light':
      if (e.state !== 'on') return t.off;
      return supportsBrightness(e) ? `${t.on} · ${brightnessPct(e)}%` : t.on;
    case 'switch':
      if (domainOf(entityId) === 'humidifier') {
        const detail = humidityDetail(hass, entityId);
        const base = e.state === 'on' ? t.humRunning : t.humOff;
        return detail ? `${base} · ${detail}` : base;
      }
      return e.state === 'on' ? t.on : t.off;
    case 'media': {
      if (e.state === 'off' || e.state === 'standby') return t.off;
      const title = e.attributes.media_title || e.attributes.source;
      return title ? `${t.on} · ${title}` : t.on;
    }
    case 'cover': {
      const map: Record<string, string> = { open: t.open, closed: t.closed, opening: t.coverOpening, closing: t.coverClosing };
      const pos = e.attributes.current_position;
      return e.state === 'open' && pos !== undefined && pos < 100 ? t.openAt(pos) : map[e.state] || e.state;
    }
    case 'climate':
      return e.state === 'off'
        ? t.climateOff
        : `${hvacLabel(e.state)} · ${fmtTemp(e.attributes.temperature)}${
            e.attributes.current_temperature !== undefined ? ` · ${t.roomTemp(fmtTemp(e.attributes.current_temperature))}` : ''
          }`;
    case 'camera':
      return e.state === 'recording' ? t.camRecording : e.state === 'streaming' ? t.camStreaming : t.camIdle;
    case 'opening':
      return e.state === 'on' ? t.open : t.closed;
    case 'motion':
      return e.state === 'on' ? t.motion : t.noMotion;
    case 'lock':
      return e.state === 'locked' ? t.locked : e.state === 'unlocked' ? t.unlocked : e.state;
    case 'action':
      return e.attributes.last_triggered ? t.lastTime(relTime(e.attributes.last_triggered)) : t.tapToRun;
    case 'sensor': {
      if (domainOf(entityId) === 'binary_sensor') return e.state === 'on' ? t.sensorActive : t.sensorIdle;
      const unit = e.attributes.unit_of_measurement;
      const n = Number(e.state);
      const v = Number.isNaN(n) ? e.state : fmt(n, Number.isInteger(n) ? 0 : 1);
      return unit ? `${v} ${unit}` : String(v);
    }
    default:
      return e.state;
  }
}

/** Normalizza la configurazione delle stanze in un elenco piatto di dispositivi. */
export function devicesOf(hass: Hass, config: PanelConfig): Device[] {
  const out: Device[] = [];
  (config.rooms || []).forEach((room, i) => {
    const roomId = roomIdOf(room, i);
    for (const d of room.devices || []) {
      const dc: DeviceConfig = typeof d === 'string' ? { entity: d } : d;
      out.push({ entity: dc.entity, name: nameOf(hass, dc.entity, dc.name), room: room.name, roomId, power: dc.power, estimated: isEstimated(hass, dc.power, dc.estimated) });
    }
  });
  return out;
}

export const roomIdOf = (room: RoomConfig, i: number) => room.id || `stanza-${i}`;

export const todoId = (c: PanelConfig) => (typeof c.todo === 'string' ? c.todo : c.todo?.entity);

/** Normalizza un elenco di entity_id o { entity, name } in solo entity_id. */
export const entityIds = (list?: (DeviceConfig | string)[]) => (list || []).map((d) => (typeof d === 'string' ? d : d.entity));

/** Nome da mostrare: quello dato in configurazione (stanze, aperture, telecamere, scene), altrimenti il friendly_name. */
export function labelOf(hass: Hass, config: PanelConfig, entityId: string): string {
  const all: (DeviceConfig | string)[] = [
    ...(config.todo ? [config.todo] : []),
    ...(config.openings || []),
    ...(config.cameras || []),
    ...(config.scenes || []),
    ...(config.rooms || []).flatMap((r) => r.devices || []),
  ];
  for (const d of all) if (typeof d !== 'string' && d.entity === entityId && d.name) return d.name;
  return nameOf(hass, entityId);
}

// ---------- azioni ----------

/** Accende o spegne un dispositivo. Restituisce il messaggio per il toast. */
export async function toggle(hass: Hass, entityId: string, name: string): Promise<string> {
  const k = kindOf(hass, entityId);
  const on = isOn(hass, entityId);
  const d = domainOf(entityId);
  const target = { entity_id: entityId };
  if (k === 'lock') {
    await hass.callService('lock', on ? 'lock' : 'unlock', {}, target);
    return `${name}: ${on ? t.msgLocked : t.msgUnlocked}`;
  }
  if (k === 'climate') {
    await hass.callService(d, on ? 'turn_off' : 'turn_on', {}, target);
    return `${name}: ${on ? t.msgOffClimate : t.msgOnClimate}`;
  }
  const domain = d === 'input_boolean' || d === 'light' || d === 'switch' || d === 'fan' || d === 'media_player' || d === 'humidifier' ? d : 'homeassistant';
  await hass.callService(domain, on ? 'turn_off' : 'turn_on', {}, target);
  return `${name}: ${on ? t.msgOff : t.msgOn}`;
}

export async function runAction(hass: Hass, entityId: string, name: string): Promise<string> {
  const d = domainOf(entityId);
  const target = { entity_id: entityId };
  if (d === 'scene') await hass.callService('scene', 'turn_on', {}, target);
  else if (d === 'script') await hass.callService('script', 'turn_on', {}, target);
  else if (d === 'button' || d === 'input_button') await hass.callService(d, 'press', {}, target);
  else if (d === 'automation') await hass.callService('automation', 'trigger', {}, target);
  return `${name}: ${t.msgStarted}`;
}
