# Home

A customizable personal homepage built with SolidJS and SolidStart. It combines a clock, date, fast search shortcuts, and a configurable widget dashboard in a lightweight browser-based start page.

Live at [https://home.d6f4e5.me/](https://home.d6f4e5.me/).

Example of what it can look like after customizing (this is not the default layout):
<!-- Add a screenshot or other showcase image here, for example: -->
![Homepage example](docs/example.png)


## Features

- Live time and date display.
- Search shortcuts that route commands to a configured URL.
- Regular web search fallback through DuckDuckGo, Google, Bing, Brave, or Ecosia.
- Customizable widgets with configurable position and size.
- Built-in widgets for weather, news, system information, and year progress.
- Light, dark, and system theme modes.
- Custom background image URL and CSS settings.
- JSON export and import for backing up or moving preferences.
- Browser localStorage persistence.
- Production service-worker caching for a more resilient offline experience.

## Using the Homepage

The features below work the same on the hosted site and on a local instance.

### Settings

Press `Ctrl + .` to open the settings panel. Settings are grouped into Appearance, Search, Widgets, Data Management, and About.

Changes are kept in the browser and can be exported as `settings.json`. Importing a valid export restores the saved configuration; resetting data clears local settings and reloads the page.

### Search

Type a configured shortcut followed by a value. The default shortcuts include:

- `wiki ${value}` opens the matching Wikipedia page.
- `gh` opens GitHub directly.

Press `Enter` to navigate in the current tab, or `Ctrl + Enter` on Windows and Linux (`Cmd + Enter` on macOS) to open the result in a new tab.

If no shortcut matches, the input is sent to the selected search engine.

## Widget Data Sources

Widgets that use external data expect a URL entered in their widget settings. The browser fetches these URLs directly, so the endpoint must allow cross-origin requests when it is hosted on another domain.

- **Weather** expects a response in the format returned by [WeatherAPI.com](https://www.weatherapi.com/), including `location`, `current`, and forecast data.
- **News** expects a JSON object with an `articles` array containing article `title`, `url`, `urlToImage`, `source.name`, and/or `author` fields.
- **System Info** expects JSON with `battery`, `cpu`, `ram`, `disk`, and `uptime` fields. The expected shape is:

	```json
	{
		"battery": { "percent": 75, "charging": true },
		"cpu": { "total_percent": 12.5, "temperature": 48.2 },
		"ram": 41.7,
		"disk": 63.4,
		"uptime": "2 days, 04:18:35"
	}
	```

- **Time Progress** is self-contained and does not require a data source.

## Running Locally

### Requirements

- Node.js 22 or newer.
- npm.

### Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build and bundle report. |
| `npm run start` | Start the production server from the built output. |
| `npm run deploy` | Build and deploy the static site to Cloudflare Workers. |

## Project Structure

```text
public/                 Static assets, service worker, and cache configuration
src/components/         Homepage and reusable UI components
src/routes/             SolidStart routes
src/settings/           Settings manager and settings modules
src/utils/              Browser storage, caching, colors, and API helpers
src/widgets/            Widget implementations and widget registry
app.config.js           SolidStart, Tailwind, and bundle visualizer config
package.json            Scripts, dependencies, and Node.js requirement
wrangler.jsonc          Cloudflare Workers deployment config
```

New widget files ending in `_widget.js` under `src/widgets/` are discovered automatically by the widget registry. A widget should extend `WidgetTemplate` and implement its content and settings behavior.

## Deployment Notes

The app is configured as a client-rendered static SolidStart application. Run `npm run build` and deploy the generated output using the hosting provider's SolidStart/Vinxi instructions.

### Cloudflare Workers

`wrangler.jsonc` deploys the build output (`.output/public`) as static assets on Cloudflare Workers, with unknown paths falling back to `index.html` for client-side routing. Point any custom domain or route at the `home` Worker in the Cloudflare dashboard.

```bash
npm run deploy
```

When deploying from a Git-connected Worker (Workers Builds), use these settings:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy --config wrangler.jsonc` |
| Preview command | `npx wrangler preview --config wrangler.jsonc` (only used if preview builds are enabled) |
| Build variable | `NODE_VERSION=22` |

The explicit `--config wrangler.jsonc` is required. In CI environments Vinxi's build also emits a Cloudflare server configuration at `.output/server/wrangler.json` plus a `.wrangler/deploy/config.json` redirect. That generated config expects a server entry point (`index.mjs`) that this client-rendered app never produces, so Wrangler must be pointed at `wrangler.jsonc` instead of following the redirect.

Run `npx wrangler dev` after a build to preview the deployment locally. Local paths in `wrangler.jsonc` are relative to the project root, so the build must exist before deploying or previewing.

The service worker is registered by the client entry point and caches the application shell and runtime assets in production. The first online visit is needed to populate the caches. External API responses still depend on their source being available and permitting browser requests.

## Technology

- [SolidJS](https://www.solidjs.com/)
- [SolidStart](https://start.solidjs.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Kobalte](https://kobalte.dev/)
- [GridStack](https://gridstackjs.com/)
- [Vinxi](https://vinxi.vercel.app/)