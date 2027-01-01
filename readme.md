# GPS Speedometer

A GPS speedometer for the car that runs as an installable web app (PWA). It works
offline, stores everything on the device and sends the location nowhere.

The interface is in Spanish.

## Features

- Live speed in km/h or mph, with a 200, 220 or 260 km/h scale
- Three skins: Clásico, Dual (analog, km/h and mph) and Futurista
- Speed alert: blue as you approach the limit, red plus a single beep when you exceed it
- Trips with distance, time, average and top speed, and a history on the device
- Portrait and landscape, full screen, and a mirror mode for windshield projection

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm run build
```

The build creates two folders, neither of them committed:

- `dist/`: the app, ready to publish
- `previo/`: the same app with a simulated speed, to review it without GPS

Geolocation only works over `https://` or on `localhost`. To try the build locally:

```bash
npx serve dist
```

## Project structure

| Path | Purpose |
| --- | --- |
| `build.mjs` | Bundles everything into a single `index.html` |
| `src/index.html` | Page markup |
| `src/css/` | Styles, one file per area |
| `src/js/state.js` | Shared state, saved settings and events between modules |
| `src/js/gps.js` | GPS readings, speed and distance |
| `src/js/trip.js`, `src/js/history.js` | Current trip and trip history |
| `src/js/alert.js` | Early warning, speed limit and sound |
| `src/js/settings.js` | Settings screen |
| `src/js/screen.js` | Orientation, full screen and keeping the screen on |
| `src/js/start.js` | Start screen and location permission diagnostics |
| `src/js/dial.js` | Mounts the selected skin and animates the needle |
| `src/js/skins/` | One file per skin |
| `wrangler.jsonc` | Cloudflare deployment settings |
| `public/` | Icons, web manifest and service worker, copied as is |
| `fonts/` | Subset of Orbitron, used by the Futurista skin |

## Adding a skin

1. Create `src/js/skins/my-skin.js` exporting `id`, `name`, `draw(c)`, which returns the
   SVG markup, and `frame(svg, value, c)`, which moves the needle. The markup needs a
   `<text class="num">` for the speed.
2. Add it to the list in `src/js/skins/index.js`.
3. Put its colors in `src/css/skins.css`, under `body[data-skin=my-skin]`, above the
   alert rules.

## Deployment

The site is static and runs on Cloudflare Workers with static assets. `wrangler.jsonc`
points to `dist/`, and its `name` must match the name of the Worker in the dashboard.

The Worker is connected to this repository:

| Setting | Value |
| --- | --- |
| Production branch | `production` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Merging into `production` publishes a new version.

Before each release, raise the major number of `version` in `package.json`. The app shows
it on the start screen and in the settings, so you can tell which version a phone runs.

## Known issues

On some recent iPhones, iOS denies location to the app installed on the home screen, even
though it works in Safari. Workaround: add it to the home screen with "Open as Web App"
turned off.

## Version history

### 7
- Dual skin: removed the gray outer rings and the borders of the digital displays

### 6
- New analog Dual skin with a digital display and trip odometer
- Configurable top of the scale: 200 (default), 220 or 260 km/h

### 5
- Code split into modules, with a build that outputs a single file
- Settings screen: skin, speed alert, units and display
- Clásico, Dual and Futurista skins
- Speed alert on by default

### 4
- Fixed startup on older Safari versions
- Full screen button, and a layout that fits the space left by the browser bars

### 3
- Clear steps on screen when the phone denies location
- Visible version number

### 1–2
- GPS speed, trips and history, in portrait and landscape
- Speed alert with early warning and a single beep
- Installable web app that works offline

## License notes

Orbitron is licensed under the SIL Open Font License 1.1.
