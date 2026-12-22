# Experience Lab

React + Vite training site for Adobe Analytics, Adobe Tags, Web SDK and Target practice. Original visual identity inspired by black/purple corporate styling; not affiliated with Adobe or Accenture.

## Start

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploy `dist/` to GitHub Pages. With GitHub Actions, use `npm ci && npm run build` and upload `dist/` as the Pages artifact. Or use a `gh-pages` deployment action. `vite.config.js` uses relative asset paths and `HashRouter` for project-site compatibility.

## Tracking

`src/dataLayer.js` exposes `emit(event, detail)`. Events are pushed into `window.adobeDataLayer` as structured objects, and the in-app debugger shows the latest 250. Examples: `pageView`, `navigationClick`, `buttonClick`, `tabChange`, `accordionExpand`, `formStart`, `formError`, `formSubmit`, `searchSubmit`, `searchResults`, `filterApply`, `fileDownload`, `videoStart`, `videoStop`, `externalLinkClick`, `exitConfirmation`, `targetExperienceView`, `targetConversion`, `consentUpdate`.

This is a **custom array-based data layer**, not a bundled official Adobe Client Data Layer library. For Adobe Tags, configure listeners or load and integrate the official library separately. Adobe Web SDK and Target require your own property, datastream, schema, consent implementation and environment credentials. No beacons are sent by this starter. The consent banner is a simulator, not a production CMP and does not enforce tracking restrictions. Never send personal information from forms into Analytics.

Three local MP4 test-pattern videos are bundled in `public/videos/` (30, 45, 60 seconds). HTML5 media events track play, pause, resume, seek, completion and watch-time milestones (10/25/50/75/90%). Watch time is approximated by accumulating small forward playback deltas; it excludes large seeks but is not a billing-grade measurement. Test clips are synthetic diagnostic patterns, not instructional videos.
