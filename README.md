# Uroš Stojanović — Spiral portfolio

A static, responsive personal portfolio. No dependencies, build tools, backend, keys or paid hosting needed.

## Publish on GitHub Pages

1. Create a **public** repository named `Melfoj.github.io` to use `https://melfoj.github.io/`, or use a repository named `portfolio` for `https://melfoj.github.io/portfolio/`.
2. Upload the **contents** of this directory (not the enclosing directory) to the repository root. Keep `assets/` intact. Commit to `main`.
3. In GitHub, open **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. Open the URL displayed by GitHub Pages once deployment succeeds. All paths are relative, so either type of repository works.

Alternatively, run `git init`, `git add .`, `git commit -m "Add spiral portfolio"`, `git branch -M main`, `git remote add origin https://github.com/Melfoj/portfolio.git`, `git push -u origin main` in this folder after creating an empty `portfolio` repository. Change the remote if you choose another repository name.

## Preview locally

Open `index.html` directly, or serve the folder using `python -m http.server 8000` and open `http://localhost:8000/`.

## Edit

- `data.js`: roles, dates, projects, hobby descriptions, tags and logo sources. The spiral is designed for 7 work items followed by 7 projects/hobbies; if adding more items, update the filter counts in `index.html`; the component calculates ring positions from the number of items.
- `style.css`: colors, layout, clean monochrome palette and responsiveness.
- `app.js`: selection, navigation, filtering, original SVG illustrations, and logo loading.
- `index.html`: introduction, education, skills, social links and contact email.

## Logos and privacy

Company logos are loaded from the following external image URLs, with bundled typographic initial fallbacks. The source files could not be downloaded in the authoring environment, so the online image responses are not verified in the deployed browser. To make them entirely local, download official logo files from the employers, place them in `assets/`, update `localLogo` and remove the `logo` property (or set it to an empty string); the local file will be used without an external request. Company trademarks belong to their respective owners; no affiliation beyond the listed employment is implied.

- NIQ: site icon via Google's favicon service; official media kit: https://nielseniq.com/global/en/about-us/niq-media-center/
- Mercor: https://thejobcompany.co.in/adminware/uploads/logos/1747326847.jpg (third-party logo)
- TERI: https://helloworld.rs/kompanija/Teri-Engineering-d.o.o/2725 (company profile logo)
- Banca Intesa: https://cdn.freebiesupply.com/logos/large/2x/banca-intesa-01-logo-png-transparent.png (third-party legacy logo; replace with current official artwork if preferred)
- Alma Quattro: https://www.almaquattro.rs/wp-content/uploads/2024/06/AQ-Logo-190-krug-veliki.png (official site)

The original CV and personal phone number are not included in this public repository. The site includes the email and public profile links from the supplied CV. Remote logo providers receive normal image requests; no analytics, cookies or tracking scripts are included. No theme or motion preference is stored locally.

## Spiral Gallery component

`components/spiral-gallery.js` defines a native `<spiral-gallery>` web component. It is an original dependency-free implementation, not a third-party React or paid component. In `app.js`, `gallery.configure({items, renderIcon, onSelect, secondsPerTurn: 100})` sets the data and speed. Both turns orbit clockwise together, completing a revolution every 100 seconds. Icons remain upright; rotation pauses on hovering a tile, keyboard focus, the Pause control, or switching to list view. The system reduced-motion setting is respected. Work entries remain on the inner turn, projects and hobbies on the outer turn.

### Version 3
The center displays US / Engineer permanently. The radial transition is eased across several nodes, and the spiral ends at the final Fitness tile. Rotation and selection behavior are unchanged.
