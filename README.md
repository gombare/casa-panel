# casa-panel

Pannello personalizzato per [Home Assistant](https://www.home-assistant.io/): stanze, dispositivi, energia, sicurezza e automazioni in un'unica interfaccia a vetro satinato, pensata prima per il telefono e poi per un tablet a muro.

Compare come voce nella barra laterale di Home Assistant e usa il suo login: niente token da gestire, funziona anche dentro l'app Home Assistant.

## Cosa c'è

| Sezione | Contenuto |
| --- | --- |
| **Casa** | Una scheda per stanza: clima in grande (temperatura e modalità), card dei dispositivi colorate quando sono accese, luminosità delle luci, tapparelle e porta del garage, telecamere, scene. Di lato: fotovoltaico, meteo con previsioni, allarme, porte e finestre. |
| **Dispositivi** | Tutti i dispositivi in una griglia, filtrabili per stanza, con stato e consumo. |
| **Energia** | Consumo, produzione e scambio con la rete in tempo reale, grafico degli ultimi 7 giorni dalle statistiche di Home Assistant, quota coperta dal sole, chi sta consumando. |
| **Sicurezza** | Immagini delle telecamere (aggiornate ogni 10 secondi), modalità dell'allarme, porte e finestre, eventi di oggi dal registro. |
| **Automazioni** | Scene, elenco delle automazioni con ultima esecuzione, attiva/disattiva ed esecuzione manuale. |

Ogni azione mostra una conferma in basso; se Home Assistant risponde con un errore, lo vedi lì.

## Installazione

1. Scarica [`dist/casa-panel.js`](dist/casa-panel.js) (oppure compilalo, vedi sotto).
2. Copialo in `/config/www/casa-panel/casa-panel.js` (con l'add-on *File editor* o *Samba*). La cartella `www` corrisponde all'indirizzo `/local/`.
3. Aggiungi a `configuration.yaml` la sezione `panel_custom` di [`examples/configuration.yaml`](examples/configuration.yaml), con i tuoi entity_id.
4. Riavvia Home Assistant. Nella barra laterale compare **Casa**.

Dopo ogni aggiornamento del file cambia il numero in `?v=` dentro `module_url`, altrimenti il browser continua a usare la versione vecchia.

## Configurazione

Tutto sta sotto `config:` nel blocco `panel_custom`. Nessuna chiave è obbligatoria: le sezioni senza dati mostrano un messaggio che spiega cosa aggiungere.

| Chiave | Descrizione |
| --- | --- |
| `title`, `subtitle` | Titolo e sottotitolo in alto. |
| `accent` | Colore principale (card accese, pulsanti attivi). |
| `background` | Immagine dietro al vetro, ad esempio una foto del soggiorno in `/local/casa-panel/sfondo.jpg`. |
| `blur` | `false` disattiva la sfocatura del vetro, utile su tablet poco potenti. |
| `weather` | Entità `weather.*`. Le previsioni arrivano in automatico. |
| `alarm` | Entità `alarm_control_panel.*` (ad esempio Alarmo). Se l'allarme chiede un codice, compare il campo per inserirlo. |
| `energy` | Sensori del fotovoltaico e dei consumi, vedi l'esempio. Le unità (W, kW, Wh, kWh) vengono convertite da sole. |
| `openings` | Sensori di apertura `binary_sensor.*` per la lista porte e finestre e per il registro eventi. Ogni voce può essere un entity_id o `{ entity, name }` per darle un nome leggibile. |
| `cameras` | Telecamere per la sezione Sicurezza; se manca usa quelle elencate nelle stanze. |
| `scenes` | Scene, script o pulsanti da avviare con un tocco. |
| `automations` | `all` oppure un elenco di `automation.*`. |
| `rooms` | Le stanze: `name`, `climate` facoltativo e `devices`. Un dispositivo può essere un entity_id o un oggetto con `entity`, `name` e `power` (sensore di potenza da mostrare). |

Domini supportati nelle stanze: `light`, `switch`, `input_boolean`, `fan`, `media_player`, `cover`, `climate`, `camera`, `lock`, `binary_sensor`, `sensor`, `scene`, `script`, `button`.

## Sviluppo

Serve Node 20 o più recente.

```bash
npm install
npm run dev     # demo con un Home Assistant finto su http://localhost:5173
npm run build   # crea dist/casa-panel.js
```

La demo (`dev/`) simula stati, servizi, statistiche, registro e previsioni, così l'interfaccia si sviluppa senza toccare la casa vera. `dev/demo-config.ts` ha la stessa forma del blocco `config` in YAML.

Struttura:

```
src/casa-panel.ts      elemento principale, navigazione, toast
src/ha.ts              lettura degli stati, testi in italiano, azioni
src/views/             le cinque sezioni e le card condivise
src/styles.ts          stile a vetro
dev/                   demo con Home Assistant simulato
```

## Licenza

MIT
