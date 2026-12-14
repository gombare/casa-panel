// Tipi minimi dell'oggetto `hass` che Home Assistant passa ai pannelli personalizzati.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HassConnection {
  subscribeMessage<T>(
    callback: (msg: T) => void,
    message: Record<string, unknown>,
  ): Promise<() => Promise<void>>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  user?: { name: string };
  language?: string;
  locale?: { language: string };
  /** Entity registry entries the frontend keeps (used to find sensors on the same device). */
  entities?: Record<string, { device_id?: string; platform?: string }>;
  connection: HassConnection;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: Record<string, unknown>,
  ): Promise<unknown>;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
}

// Configurazione del pannello, letta da `panel_custom.config` in configuration.yaml.

export interface DeviceConfig {
  entity: string;
  name?: string;
  /** Sensore di potenza (W) da mostrare sulla card e nella lista consumi. */
  power?: string;
  /** Forza stima (true) o misura (false) per `power`; se manca, è stima quando il sensore è di Powercalc. */
  estimated?: boolean;
}

/** Sensore di potenza che non è un dispositivo di una stanza (frigo, carico di base). */
export interface ConsumerConfig {
  entity: string;
  name?: string;
  /** Testo accanto al nome, es. la stanza. */
  label?: string;
  estimated?: boolean;
}

export interface RoomConfig {
  id?: string;
  name: string;
  /** Climate or humidifier entity shown large at the top of the room. */
  climate?: string;
  devices: (DeviceConfig | string)[];
}

export interface SceneConfig {
  entity: string;
  name?: string;
  /** Se presente, chiede una seconda pressione prima di avviare (es. "Spengo tutto?"). */
  confirm?: string;
}

/** Uno schermo di casa (tablet a muro, Kindle…) con batteria e stato. */
export interface ScreenConfig {
  name: string;
  /** Solo per l'icona. */
  kind?: 'tablet' | 'kindle';
  /** Sensore della batteria in %. Se ha l'attributo charging, lo usa per "in carica". */
  battery?: string;
  /** binary_sensor acceso quando il dispositivo è in carica o collegato. */
  charging?: string;
  /** switch dello schermo, per accenderlo e spegnerlo. */
  screen?: string;
  /** Sensore con l'indirizzo della pagina aperta. */
  page?: string;
  /** button che ricarica la pagina iniziale. */
  reload?: string;
  /** Sensore timestamp dell'ultimo contatto (per esempio sensor.kinboard_last_update). */
  last_seen?: string;
  /** Minuti senza contatto dopo cui lo schermo è "fermo" (predefinito 60). */
  stale_after?: number;
  /** Ore in cui lo schermo non si aggiorna e non va segnalato come fermo, es. [23, 7]. */
  quiet_hours?: [number, number];
}

/** Avviso che compare solo quando un'entità è in un certo stato. */
export interface AlertConfig {
  entity: string;
  /** Mostra l'avviso quando lo stato è uno di questi. */
  state?: string | string[];
  /** Mostra l'avviso quando lo stato NON è nessuno di questi. */
  state_not?: string | string[];
  text: string;
  /** Entità il cui valore compare accanto al testo, es. il tempo rimanente. */
  detail?: string;
  /** warn = arancione, info = neutro (predefinito). */
  level?: 'info' | 'warn';
}

export interface EnergyConfig {
  /** Potenza istantanea del fotovoltaico (W o kW). */
  solar_power?: string;
  /** Potenza istantanea assorbita dalla casa (W o kW). */
  house_power?: string;
  /** Potenza scambiata con la rete: positiva = prelievo, negativa = immissione. */
  grid_power?: string;
  /** Energia prodotta oggi (kWh). */
  solar_today?: string;
  /** Energia consumata oggi (kWh). */
  house_today?: string;
  /** Contatori cumulativi (total_increasing) usati per il grafico dei 7 giorni. */
  solar_total?: string;
  house_total?: string;
  /** Potenza nominale dell'impianto, solo per l'etichetta (es. "3,3 kWp"). */
  peak?: string;
  /** Forza stima/misura per `house_power`; se manca, è stima quando il sensore è di Powercalc. */
  house_estimated?: boolean;
  /** Altri sensori di potenza per la lista consumi, oltre ai `power` dei dispositivi. */
  consumers?: (string | ConsumerConfig)[];
}

export interface PanelConfig {
  title?: string;
  /** Interface language ("en", "it"). Defaults to the Home Assistant user language. */
  language?: string;
  subtitle?: string;
  /** Orologio e data al posto del titolo, per un tablet a muro. */
  clock?: boolean;
  /** Sensore con il menù del giorno, mostrato sotto il titolo. */
  menu?: string;
  /** Persone (person.*) mostrate in alto come a casa / fuori. */
  people?: string[];
  alerts?: AlertConfig[];
  /** Schermi di casa, mostrati in cima a Dispositivi. */
  screens?: ScreenConfig[];
  /** Lista todo.* da mostrare e modificare, es. la spesa: entity_id oppure { entity, name }. */
  todo?: string | DeviceConfig;
  /** Sezione e stanza con cui si apre il pannello. */
  /** `home`, `devices`, `energy`, `security`, `automations` (the Italian ids also work). */
  start_view?: ViewId | 'home' | 'devices' | 'energy' | 'security' | 'automations';
  start_room?: string;
  /** Dopo tanti secondi senza tocchi torna alla sezione e stanza iniziali (utile sul tablet). */
  return_after?: number;
  accent?: string;
  /** Immagine di sfondo dietro al vetro, es. /local/casa-panel/sfondo.jpg */
  background?: string;
  /** Disattiva la sfocatura del vetro sui dispositivi lenti. */
  blur?: boolean;
  weather?: string;
  alarm?: string;
  energy?: EnergyConfig;
  /** Sensori di apertura: entity_id oppure { entity, name } per dare un nome leggibile. */
  openings?: (DeviceConfig | string)[];
  cameras?: (DeviceConfig | string)[];
  scenes?: SceneConfig[];
  /** Elenco di automazioni da mostrare, oppure "all" per mostrarle tutte. */
  automations?: string[] | 'all';
  rooms?: RoomConfig[];
}

export type ViewId = 'casa' | 'dispositivi' | 'energia' | 'sicurezza' | 'automazioni';

export interface ForecastDay {
  datetime: string;
  temperature?: number;
  templow?: number;
  condition?: string;
}
