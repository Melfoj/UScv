# Uroš Stojanović — Spiral portfolio

A static, responsive personal portfolio. No dependencies, build tools, backend, keys or paid hosting needed.

## Edit

- `data.js`: roles, dates, projects, hobby descriptions, tags and logo sources. The spiral is designed for 7 work items followed by 7 projects/hobbies; if adding more items, update the filter counts in `index.html`; the component calculates ring positions from the number of items.
- `style.css`: colors, layout, clean monochrome palette and responsiveness.
- `app.js`: selection, navigation, filtering, original SVG illustrations, and logo loading.
- `index.html`: introduction, education, skills, social links and contact email.

## Logos and privacy

Company logos are loaded from the following external image URLs, with bundled typographic initial fallbacks. The source files could not be downloaded in the authoring environment, so the online image responses are not verified in the deployed browser. To make them entirely local, download official logo files from the employers, place them in `assets/`, update `localLogo` and remove the `logo` property (or set it to an empty string); the local file will be used without an external request. Company trademarks belong to their respective owners; no affiliation beyond the listed employment is implied.

## Spiral Gallery component

`components/spiral-gallery.js` defines a native `<spiral-gallery>` web component. It is an original dependency-free implementation, not a third-party React or paid component. In `app.js`, `gallery.configure({items, renderIcon, onSelect, secondsPerTurn: 100})` sets the data and speed. Both turns orbit clockwise together, completing a revolution every 100 seconds. Icons remain upright; rotation pauses on hovering a tile, keyboard focus, the Pause control, or switching to list view. The system reduced-motion setting is respected. Work entries remain on the inner turn, projects and hobbies on the outer turn.
