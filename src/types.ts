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
}

export interface RoomConfig {
  id?: string;
  name: string;
  /** Entità climate mostrata in grande in cima alla stanza. */
  climate?: string;
  devices: (DeviceConfig | string)[];
}

export interface SceneConfig {
  entity: string;
  name?: string;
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
}

export interface PanelConfig {
  title?: string;
  subtitle?: string;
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
