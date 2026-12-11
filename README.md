# casa-panel

A custom panel for [Home Assistant](https://www.home-assistant.io/): rooms, devices, energy, security and automations in one frosted-glass interface, designed for the phone first and for a wall tablet second.

It shows up as an entry in the Home Assistant sidebar and uses Home Assistant's own login: there are no tokens to manage, and it works inside the Home Assistant companion app too.

![The panel on a wall tablet](docs/tablet.png)

| Home | Devices | Energy | Security |
| --- | --- | --- | --- |
| ![Home](docs/phone-home.png) | ![Devices](docs/phone-devices.png) | ![Energy](docs/phone-energy.png) | ![Security](docs/phone-security.png) |

*Screenshots from the built-in demo, with made-up data.*

> The interface is available in English and Italian and follows your Home Assistant language. Set `language` to force one.

## Features

| Section | What it shows |
| --- | --- |
| **Casa** (home) | One tab per room: the climate entity front and centre (temperature and mode, or target humidity for a dehumidifier), device cards that light up when on, light brightness, covers and garage doors, cameras, scenes. On the side: solar production, weather with forecast, shopping list, alarm, doors and windows. Alerts appear at the top only when something needs attention. |
| **Dispositivi** (devices) | Every device in one grid, filterable by room, with state and power draw. Above it, the house's screens (wall tablet, e-reader…) with battery, screen state and last check-in. |
| **Energia** (energy) | Live consumption, production and grid exchange, the last 7 days from Home Assistant's statistics, the share covered by solar, and what is drawing power right now. |
| **Sicurezza** (security) | Camera snapshots (refreshed every 10 seconds), alarm modes, doors and windows, and today's events from the logbook. |
| **Automazioni** (automations) | Scenes, plus every automation with its last run, an on/off switch and a run-now button. |

Every action shows a confirmation at the bottom of the screen; if Home Assistant returns an error, you see it there.

## Installation

1. Download [`dist/casa-panel.js`](dist/casa-panel.js), or build it yourself (see below).
2. Copy it to `/config/www/casa-panel/casa-panel.js`, for example with the *File editor* or *Samba* add-on. The `www` folder is served at `/local/`.
3. Add the `panel_custom` block from [`examples/configuration.yaml`](examples/configuration.yaml) to your `configuration.yaml`, with your own entity IDs.
4. Restart Home Assistant. **Casa** appears in the sidebar.

Home Assistant tells browsers to cache files in `/local/` for a month: after every update, change the `?v=` number in `module_url` and restart, or browsers keep the old version.

### Several panels, one configuration

You can register the panel more than once, for example one for the phone and one for a wall tablet, and share the configuration with a YAML anchor:

```yaml
panel_custom:
  - name: casa-panel
    url_path: casa
    sidebar_title: Casa
    module_url: /local/casa-panel/casa-panel.js?v=1
    config: &casa
      title: Home
      # … rooms, alarm, weather …
  - name: casa-panel
    url_path: pannello
    sidebar_title: Pannello
    module_url: /local/casa-panel/casa-panel.js?v=1
    config:
      <<: *casa
      clock: true
      return_after: 120
```

Each panel remembers its own last section and room.

On a wall tablet, open the panel with `?kiosk` at the end of the address (for example `http://192.168.1.10/pannello?kiosk`): the Home Assistant sidebar is then hidden on that device.

## Configuration

Everything goes under `config:` in the `panel_custom` block. No key is required: a section without data shows a message explaining what to add.

| Key | Description |
| --- | --- |
| `title`, `subtitle` | Title and subtitle at the top. |
| `language` | `en` or `it`. By default the panel uses the language of the Home Assistant user, and falls back to English. |
| `clock` | `true` shows the time and date instead of the title, for a wall tablet. |
| `menu` | A sensor with today's meal plan, shown under the title or the date. |
| `people` | People (`person.*`) shown at the top as home or away. |
| `alerts` | Alerts that appear only when needed. Each entry has `entity`, `text`, and `state` or `state_not` (one state or a list); optionally `detail` (an entity whose value is shown next to the text) and `level: warn`. Without `state` or `state_not`, the alert shows while the entity is `on`. |
| `screens` | The house's screens (wall tablet, e-reader…), shown at the top of Devices. Each entry: `name`, `kind` (`tablet` or `kindle`), and optionally `battery`, `charging`, `screen` (a switch), `page`, `reload` (a button), `last_seen` (a timestamp sensor), `stale_after` (minutes, default 60), `quiet_hours` (for example `[23, 7]`). |
| `todo` | A `todo.*` list to view and edit, such as the shopping list: an entity ID or `{ entity, name }`. |
| `start_view`, `start_room` | The section (`home`, `devices`, `energy`, `security`, `automations`) and the room ID the panel opens on. |
| `return_after` | Seconds without a touch after which the panel goes back to its start section and room. |
| `accent` | Main colour (cards that are on, active buttons). |
| `background` | An image behind the glass, for example a photo of your living room in `/local/casa-panel/background.jpg`. |
| `blur` | `false` turns off the glass blur, useful on slow tablets. |
| `weather` | A `weather.*` entity. The forecast is loaded automatically. |
| `alarm` | An `alarm_control_panel.*` entity (for example Alarmo). If the alarm needs a code, a field appears to enter it. |
| `energy` | Solar and consumption sensors, see the example. Units (W, kW, Wh, kWh) are converted automatically. |
| `openings` | Door and window `binary_sensor.*` entities for the openings list and the event log. Each entry can be an entity ID or `{ entity, name }` to give it a readable name. |
| `cameras` | Cameras for the Security section; when missing, the cameras listed in the rooms are used. |
| `scenes` | Scenes, scripts or buttons to run with one tap. With `confirm: "Text?"` a second tap is needed. |
| `automations` | `all`, or a list of `automation.*` entities. |
| `rooms` | The rooms: `name`, an optional `climate` (a `climate.*` or `humidifier.*` entity shown large at the top; for a humidifier, a temperature sensor and a timer `select` on the same device are shown too), and `devices`. A device can be an entity ID or an object with `entity`, `name` and `power` (a power sensor to show). |

Supported domains in rooms: `light`, `switch`, `input_boolean`, `fan`, `humidifier`, `media_player`, `cover`, `climate`, `camera`, `lock`, `binary_sensor`, `sensor`, `scene`, `script`, `button`.

## Development

Requires Node 20 or newer.

```bash
npm install
npm run dev     # demo with a simulated Home Assistant at http://localhost:5173
npm run build   # builds dist/casa-panel.js
```

The demo (`dev/`) simulates states, services, statistics, logbook and forecasts, so you can work on the interface without touching a real house. Add `?tablet` to the demo address to see the wall-tablet layout, and `?lang=en` or `?lang=it` to switch language. `dev/demo-config.ts` has the same shape as the YAML `config` block.

Layout:

```
src/casa-panel.ts      main element, navigation, notifications
src/ha.ts              reading states, labels, actions
src/i18n.ts            interface strings, one dictionary per language
src/views/             the five sections and the shared cards
src/styles.ts          the glass style
dev/                   demo with a simulated Home Assistant
```

## Translations

All interface strings live in `src/i18n.ts`. To add a language, copy the `it` dictionary, translate it, and add it to `LANGUAGES` with its locale (for example `fr: { locale: 'fr-FR', strings: fr }`). TypeScript checks that no key is missing. Pull requests are welcome.

## License

MIT
