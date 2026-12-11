// Home Assistant finto per sviluppare il pannello senza un'istanza vera.
import '../src/casa-panel';
import type { Hass, HassEntity } from '../src/types';
import { demoConfig } from './demo-config';
import { toEnglish } from './demo-en';

const params = new URLSearchParams(location.search);
const lang = params.get('lang') === 'en' ? 'en' : 'it';

const now = new Date().toISOString();
const ago = (min: number) => new Date(Date.now() - min * 60e3).toISOString();

function ent(entity_id: string, state: string, attributes: Record<string, any> = {}): HassEntity {
  return { entity_id, state, attributes, last_changed: now, last_updated: now };
}

const DIMMABLE = { supported_color_modes: ['brightness'] };
const NOMINAL_W: Record<string, number> = {
  'light.soggiorno': 18,
  'media_player.tv_philips': 90,
  'switch.lavastoviglie': 1200,
  'switch.ciabatta_meross': 120,
};
const POWER_SENSOR: Record<string, string> = {
  'light.soggiorno': 'sensor.luce_soggiorno_potenza',
  'media_player.tv_philips': 'sensor.tv_philips_potenza',
  'switch.lavastoviglie': 'sensor.lavastoviglie_potenza',
  'switch.ciabatta_meross': 'sensor.ciabatta_meross_potenza',
};

const states: Record<string, HassEntity> = {};
const add = (e: HassEntity) => (states[e.entity_id] = lang === 'en' ? toEnglish(e) : e);

add(ent('light.soggiorno', 'on', { ...DIMMABLE, brightness: 178, friendly_name: 'Luce soggiorno' }));
add(ent('light.faretti_cucina', 'on', { ...DIMMABLE, brightness: 255, friendly_name: 'Faretti cucina' }));
add(ent('light.tavolo_cucina', 'off', { ...DIMMABLE, friendly_name: 'Luce tavolo' }));
add(ent('light.scale', 'off', { ...DIMMABLE, friendly_name: 'Luce scale' }));
add(ent('light.cameretta', 'off', { ...DIMMABLE, friendly_name: 'Luce cameretta' }));
add(ent('light.specchio_bagno', 'unavailable', { supported_color_modes: ['onoff'], friendly_name: 'Luce specchio' }));
add(ent('media_player.tv_philips', 'off', { friendly_name: 'TV Philips' }));
add(ent('switch.lavastoviglie', 'on', { friendly_name: 'Lavastoviglie' }));
add(ent('switch.ciabatta_meross', 'on', { friendly_name: 'Ciabatta Meross' }));
add(
  ent('humidifier.deumidificatore', 'on', {
    friendly_name: 'Deumidificatore',
    device_class: 'dehumidifier',
    current_humidity: 58,
    humidity: 50,
    min_humidity: 30,
    max_humidity: 80,
    target_humidity_step: 5,
    mode: 'continuous',
    available_modes: ['continuous', 'auto', 'sleep'],
  }),
);
add(ent('switch.asciugatrice', 'off', { friendly_name: 'Asciugatrice' }));
add(ent('sensor.deumidificatore_temperatura', '19', { friendly_name: 'Deumidificatore Temperatura', device_class: 'temperature', unit_of_measurement: '°C' }));
add(
  ent('select.deumidificatore_timer', 'cancel', {
    friendly_name: 'Deumidificatore Timer',
    options: ['cancel', ...Array.from({ length: 24 }, (_, i) => `${i + 1}h`)],
  }),
);
// Registry entries: the dehumidifier, its temperature sensor and its timer belong to the same device.
const entities = {
  'humidifier.deumidificatore': { device_id: 'dehum' },
  'sensor.deumidificatore_temperatura': { device_id: 'dehum' },
  'select.deumidificatore_timer': { device_id: 'dehum' },
};
add(ent('switch.luci_terrazzo', 'off', { friendly_name: 'Luci terrazzo' }));
add(ent('cover.porta_garage', 'closed', { device_class: 'garage', friendly_name: 'Porta garage' }));
add(
  ent('climate.bosch_soggiorno', 'heat', {
    friendly_name: 'Condizionatore Bosch',
    hvac_modes: ['off', 'heat', 'cool', 'dry', 'fan_only', 'auto'],
    temperature: 21.5,
    current_temperature: 20.5,
    target_temp_step: 0.5,
    min_temp: 16,
    max_temp: 30,
  }),
);
for (const [id, name, pic] of [
  ['camera.tapo_soggiorno', 'Tapo soggiorno', 'soggiorno'],
  ['camera.tapo_garage', 'Tapo garage', 'garage'],
  ['camera.baseus_terrazzo', 'Baseus terrazzo', 'terrazzo'],
]) {
  add(ent(id, 'idle', { friendly_name: name, entity_picture: `/cams/${pic}.svg` }));
}
add(ent('binary_sensor.porta_ingresso', 'off', { device_class: 'door', friendly_name: 'Porta d’ingresso' }));
add(ent('binary_sensor.finestra_salotto', 'off', { device_class: 'window', friendly_name: 'Finestra salotto' }));
add(ent('binary_sensor.portafinestra_cucina', 'on', { device_class: 'door', friendly_name: 'Porta-finestra cucina' }));
add(ent('binary_sensor.portafinestra_bagno', 'off', { device_class: 'door', friendly_name: 'Porta-finestra bagno' }));
add(ent('binary_sensor.movimento_terrazzo', 'off', { device_class: 'motion', friendly_name: 'Movimento terrazzo' }));
add(ent('sensor.fotovoltaico_potenza', '1.92', { unit_of_measurement: 'kW', device_class: 'power' }));
add(ent('sensor.fotovoltaico_oggi', '9.8', { unit_of_measurement: 'kWh' }));
add(ent('sensor.casa_energia_oggi', '6.4', { unit_of_measurement: 'kWh' }));
add(ent('sensor.fotovoltaico_totale', '18234.2', { unit_of_measurement: 'kWh', state_class: 'total_increasing' }));
add(ent('sensor.casa_energia_totale', '24120.7', { unit_of_measurement: 'kWh', state_class: 'total_increasing' }));
add(
  ent('weather.casa', 'partlycloudy', {
    friendly_name: 'Casa',
    temperature: 18,
    temperature_unit: '°C',
  }),
);
add(
  ent('alarm_control_panel.alarmo', 'disarmed', {
    friendly_name: 'Alarmo',
    supported_features: 1 | 2 | 4,
    code_format: null,
  }),
);
for (const [id, name, state, last] of [
  ['automation.esco_dal_pulsante', 'Esco dal pulsante all’ingresso', 'on', 600],
  ['automation.buonanotte', 'Buonanotte (doppio clic)', 'on', 760],
  ['automation.notifica_aperture', 'Porta o finestra aperta con allarme inserito', 'on', 2900],
  ['automation.lavastoviglie_finita', 'Lavastoviglie finita', 'on', 1300],
  ['automation.sole_in_avanzo', 'Sole in avanzo: avvisa per lavatrice', 'off', 0],
] as const) {
  add(ent(id, state, { friendly_name: name, last_triggered: last ? ago(last) : null }));
}
add(ent('script.esco', 'off', { friendly_name: 'Esco' }));
add(ent('sensor.kinboard_menu', 'Pranzo: Pasta al pomodoro · Cena: Minestrone', { friendly_name: 'Menù' }));
add(ent('person.alex', 'home', { friendly_name: 'Alex' }));
add(ent('sensor.tablet_batteria', '64', { unit_of_measurement: '%', device_class: 'battery' }));
add(ent('binary_sensor.tablet_connesso', 'on', { device_class: 'plug' }));
add(ent('switch.tablet_schermo', 'on', { friendly_name: 'Schermo' }));
add(ent('sensor.tablet_pagina', 'http://192.168.1.10/pannello?kiosk', {}));
add(ent('button.tablet_ricarica', 'unknown', { friendly_name: 'Ricarica' }));
add(ent('sensor.kinboard_battery', '17', { unit_of_measurement: '%', device_class: 'battery', charging: false }));
add(ent('sensor.kinboard_last_update', ago(95), { device_class: 'timestamp' }));
add(ent('sensor.lavastoviglie_tempo', '42', { unit_of_measurement: 'min', friendly_name: 'Tempo rimanente' }));
add(ent('binary_sensor.lavastoviglie_sale', 'on', { device_class: 'problem', friendly_name: 'Manca il sale' }));
const todoItems = [
  { uid: '1', summary: 'Latte', status: 'needs_action' },
  { uid: '2', summary: 'Pane', status: 'needs_action' },
  { uid: '3', summary: 'Detersivo', status: 'completed' },
];
const todo = lang === 'en' ? toEnglish(todoItems) : todoItems;
const syncTodo = () => add(ent('todo.shopping_list', String(todo.filter((t) => t.status === 'needs_action').length), { friendly_name: 'Spesa' }));
syncTodo();
add(ent('script.buonanotte', 'off', { friendly_name: 'Buonanotte' }));
add(ent('scene.film', 'scening', { friendly_name: 'Film' }));

function recompute() {
  let load = 250; // carichi sempre accesi (frigo, router, standby)
  for (const [id, sensor] of Object.entries(POWER_SENSOR)) {
    const e = states[id];
    let w = 0;
    if (e.state === 'on' || e.state === 'playing' || e.state === 'idle') {
      w = NOMINAL_W[id] * (e.attributes.brightness ? e.attributes.brightness / 255 : 1);
    }
    load += w;
    states[sensor] = ent(sensor, w.toFixed(1), { unit_of_measurement: 'W', device_class: 'power' });
  }
  for (const id of ['light.faretti_cucina', 'light.tavolo_cucina', 'light.scale', 'light.cameretta', 'switch.luci_terrazzo']) {
    if (states[id].state === 'on') load += 15;
  }
  states['sensor.casa_potenza'] = ent('sensor.casa_potenza', String(Math.round(load)), { unit_of_measurement: 'W', device_class: 'power' });
}

const set = (id: string, state: string, attrs: Record<string, any> = {}) => {
  const old = states[id];
  states[id] = { ...old, state, attributes: { ...old.attributes, ...attrs }, last_changed: new Date().toISOString() };
};

async function callService(domain: string, service: string, data: Record<string, any> = {}, target: Record<string, any> = {}) {
  await new Promise((r) => setTimeout(r, 120));
  const ids: string[] = ([] as string[]).concat(target.entity_id || data.entity_id || []);
  for (const id of ids) {
    const d = id.split('.')[0];
    if (service === 'turn_on') {
      if (d === 'light') {
        const b = data.brightness_pct !== undefined ? Math.round((data.brightness_pct / 100) * 255) : states[id].attributes.brightness || 200;
        set(id, 'on', states[id].attributes.supported_color_modes?.includes('brightness') ? { brightness: b } : {});
      } else if (d === 'media_player') set(id, 'on', { source: 'Netflix' });
      else if (d === 'climate') set(id, 'heat');
      else if (d === 'script' || d === 'scene') {
        if (id === 'script.esco') {
          for (const l of Object.keys(states).filter((k) => k.startsWith('light.') && states[k].state === 'on')) set(l, 'off');
          set('alarm_control_panel.alarmo', 'armed_away');
        } else if (id === 'script.buonanotte') {
          for (const l of Object.keys(states).filter((k) => k.startsWith('light.') && states[k].state === 'on')) set(l, 'off');
          set('alarm_control_panel.alarmo', 'armed_night');
        } else if (id === 'scene.film') {
          set('light.soggiorno', 'on', { brightness: 38 });
          set('media_player.tv_philips', 'on', { source: 'Netflix' });
        }
        set(id, states[id].state, { last_triggered: new Date().toISOString() });
      } else set(id, 'on');
    } else if (service === 'turn_off') set(id, d === 'light' ? 'off' : d === 'media_player' ? 'off' : 'off');
    else if (service === 'set_temperature') set(id, states[id].state, { temperature: data.temperature });
    else if (service === 'set_humidity') set(id, states[id].state, { humidity: data.humidity });
    else if (service === 'set_mode') set(id, states[id].state, { mode: data.mode });
    else if (service === 'select_option') set(id, data.option);
    else if (service === 'set_hvac_mode') set(id, data.hvac_mode);
    else if (service === 'open_cover') set(id, 'open');
    else if (service === 'close_cover') set(id, 'closed');
    else if (service === 'stop_cover') set(id, states[id].state);
    else if (service === 'alarm_disarm') set(id, 'disarmed');
    else if (service.startsWith('alarm_arm_')) set(id, `armed_${service.replace('alarm_arm_', '')}`);
    else if (domain === 'todo' && service === 'add_item') todo.push({ uid: String(Date.now()), summary: data.item, status: 'needs_action' });
    else if (domain === 'todo' && service === 'update_item') todo.forEach((t) => t.uid === data.item && (t.status = data.status));
    else if (domain === 'todo' && service === 'remove_completed_items') todo.splice(0, todo.length, ...todo.filter((t) => t.status !== 'completed'));
    else if (service === 'trigger') set(id, states[id].state, { last_triggered: new Date().toISOString() });
  }
  if (domain === 'todo') syncTodo();
  recompute();
  publish();
}

async function callWS<T>(msg: Record<string, any>): Promise<T> {
  await new Promise((r) => setTimeout(r, 200));
  if (msg.type === 'recorder/statistics_during_period') {
    const start = Date.parse(msg.start_time);
    const used = [9.2, 11.8, 14.1, 8.6, 9.9, 10.7, 6.4];
    const sun = [10.3, 12.9, 7.8, 4.4, 13.5, 14.6, 9.8];
    const rows = (vals: number[]) => vals.map((v, i) => ({ start: start + i * 864e5, end: start + (i + 1) * 864e5, change: v }));
    return { 'sensor.casa_energia_totale': rows(used), 'sensor.fotovoltaico_totale': rows(sun) } as T;
  }
  if (msg.type === 'todo/item/list') return { items: todo.map((t) => ({ ...t })) } as T;
  if (msg.type === 'logbook/get_events') {
    const t = (h: number, m: number) => {
      const d = new Date();
      d.setHours(h, m, 0, 0);
      return d.getTime() / 1000;
    };
    return [
      { when: t(10, 42), entity_id: 'binary_sensor.portafinestra_cucina', state: 'on' },
      { when: t(9, 15), entity_id: 'binary_sensor.movimento_terrazzo', state: 'on' },
      { when: t(8, 4), entity_id: 'binary_sensor.porta_ingresso', state: 'off' },
      { when: t(8, 3), entity_id: 'binary_sensor.porta_ingresso', state: 'on' },
      { when: t(7, 31), entity_id: 'alarm_control_panel.alarmo', state: 'disarmed' },
    ] as T;
  }
  throw new Error(`WS non simulato: ${msg.type}`);
}

const connection = {
  async subscribeMessage<T>(cb: (m: T) => void, msg: Record<string, unknown>) {
    if (msg.type === 'weather/subscribe_forecast') {
      const day = (i: number, condition: string, temperature: number, templow: number) => ({
        datetime: new Date(Date.now() + i * 864e5).toISOString(),
        condition,
        temperature,
        templow,
      });
      setTimeout(
        () =>
          cb({
            forecast: [
              day(0, 'partlycloudy', 20, 13),
              day(1, 'sunny', 21, 14),
              day(2, 'rainy', 19, 13),
              day(3, 'cloudy', 17, 12),
              day(4, 'sunny', 18, 12),
            ],
          } as T),
        100,
      );
    }
    return async () => {};
  },
};

const panel = document.querySelector('casa-panel')!;
function publish() {
  const hass: Hass = { states: { ...states }, user: { name: 'Alex' }, language: lang, entities, connection, callService, callWS };
  panel.hass = hass;
}

panel.panel = { config: lang === 'en' ? toEnglish(demoConfig) : demoConfig };
panel.narrow = window.innerWidth < 870;
if (params.get('view')) panel.view = params.get('view') as any;
recompute();
publish();
(window as any).panelEl = panel;
