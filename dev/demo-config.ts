import type { PanelConfig } from '../src/types';

// Stessa forma di `panel_custom.config` in configuration.yaml (vedi examples/configuration.yaml).
export const demoConfig: PanelConfig = {
  title: 'Casa',
  subtitle: 'Casa demo',
  accent: '#f2c14e',
  clock: new URLSearchParams(location.search).has('tablet'),
  menu: 'sensor.kinboard_menu',
  people: ['person.alex'],
  todo: 'todo.shopping_list',
  return_after: 120,
  screens: [
    { name: 'Tablet studio', kind: 'tablet', battery: 'sensor.tablet_batteria', charging: 'binary_sensor.tablet_connesso', screen: 'switch.tablet_schermo', page: 'sensor.tablet_pagina', reload: 'button.tablet_ricarica' },
    { name: 'Kindle frigo', kind: 'kindle', battery: 'sensor.kinboard_battery', last_seen: 'sensor.kinboard_last_update', quiet_hours: [23, 7] },
  ],
  alerts: [
    { entity: 'switch.lavastoviglie', state: 'on', text: 'Lavastoviglie in funzione', detail: 'sensor.lavastoviglie_tempo' },
    { entity: 'binary_sensor.lavastoviglie_sale', text: 'Lavastoviglie: manca il sale', level: 'warn' },
  ],
  weather: 'weather.casa',
  alarm: 'alarm_control_panel.alarmo',
  energy: {
    solar_power: 'sensor.fotovoltaico_potenza',
    house_power: 'sensor.casa_potenza',
    solar_today: 'sensor.fotovoltaico_oggi',
    house_today: 'sensor.casa_energia_oggi',
    solar_total: 'sensor.fotovoltaico_totale',
    house_total: 'sensor.casa_energia_totale',
    peak: '3,3 kWp',
  },
  openings: [
    'binary_sensor.porta_ingresso',
    'binary_sensor.finestra_salotto',
    'binary_sensor.portafinestra_cucina',
    'binary_sensor.portafinestra_bagno',
  ],
  cameras: ['camera.tapo_soggiorno', 'camera.tapo_garage', 'camera.baseus_terrazzo'],
  scenes: [
    { entity: 'script.esco', name: 'Esco' },
    { entity: 'script.buonanotte', name: 'Buonanotte', confirm: 'Spengo tutto?' },
    { entity: 'scene.film', name: 'Film' },
  ],
  automations: 'all',
  rooms: [
    {
      id: 'soggiorno',
      name: 'Soggiorno',
      climate: 'climate.bosch_soggiorno',
      devices: [
        { entity: 'light.soggiorno', name: 'Luce soggiorno', power: 'sensor.luce_soggiorno_potenza' },
        { entity: 'media_player.tv_philips', name: 'TV Philips', power: 'sensor.tv_philips_potenza' },
        'binary_sensor.finestra_salotto',
        'camera.tapo_soggiorno',
      ],
    },
    {
      id: 'cucina',
      name: 'Cucina',
      devices: [
        { entity: 'light.faretti_cucina', name: 'Faretti' },
        { entity: 'light.tavolo_cucina', name: 'Luce tavolo' },
        { entity: 'switch.lavastoviglie', name: 'Lavastoviglie', power: 'sensor.lavastoviglie_potenza' },
        'binary_sensor.portafinestra_cucina',
      ],
    },
    {
      id: 'studio',
      name: 'Studio',
      devices: [{ entity: 'switch.ciabatta_meross', name: 'Ciabatta Meross', power: 'sensor.ciabatta_meross_potenza' }],
    },
    {
      id: 'notte',
      name: 'Zona notte',
      devices: [
        { entity: 'light.scale', name: 'Luce scale' },
        { entity: 'light.cameretta', name: 'Luce cameretta' },
        { entity: 'light.specchio_bagno', name: 'Luce specchio' },
        'binary_sensor.portafinestra_bagno',
      ],
    },
    {
      id: 'esterni',
      name: 'Garage e terrazzo',
      devices: [
        { entity: 'cover.porta_garage', name: 'Porta garage' },
        { entity: 'switch.luci_terrazzo', name: 'Luci terrazzo' },
        'binary_sensor.movimento_terrazzo',
        'camera.tapo_garage',
        'camera.baseus_terrazzo',
      ],
    },
    {
      name: 'Lavanderia',
      climate: 'humidifier.deumidificatore',
      devices: [
        { entity: 'humidifier.deumidificatore', name: 'Deumidificatore' },
        { entity: 'switch.asciugatrice', name: 'Asciugatrice' },
      ],
    },
  ],
};
