# KAH — Khaled Habib · Portfolio v3 (3D)

"Brands, built in layers." A scroll-driven 3D journey built with Three.js, GSAP ScrollTrigger and Lenis.
Everything is static: no build step. It runs as-is on GitHub Pages.

## Publish on GitHub Pages
Upload everything in this folder to the root of the `KAH` repo, replacing the old files, then commit.
The `tools/` folder is optional on the server (it's only for you).

## Preview on your Mac before uploading
The 3D needs a small local server (double-clicking index.html won't load the 3D modules):
    cd "path/to/this/folder"
    python3 -m http.server 8000
Then open http://localhost:8000
- add `?hq` to the address to force full quality on any machine
- add `?lite` to preview the light mobile version

## Logos strip
The site reads `assets/logos/logos.json`. To add or remove logos, put the PNGs in your logos folder and run:
    pip3 install pillow
    python3 tools/build-logos.py "/Volumes/SSD/#KAH/PORTOFOLIO/PNG LOGOS"
Every logo is trimmed, turned white and fitted into the same frame automatically.
Open `assets/logos/logos.json` to edit a logo's `name` (shown on hover) or `url` (opens on click). Your edits are kept the next time you run the script.

## Projects
All project data is in `data.js`.
- The 8 projects in the 3D "Selected work" helix are the `FEATURED` list at the top of `app.js`.
- Other projects appear under "More work", plus the `ARCHIVE` list (cover + Behance link only).

## Store (Plugins, Scripts & Apps)
The store lives at `store.html` and reads all products from `store-data.js` (also used for the homepage teaser section).
- To add a new plugin or app, copy one product block in `store-data.js` and edit its `id`, `title`, `price`, `apps` (`ps`, `ai`, `ae`, `app`), and `status` (`"live"`, `"free"`, or `"coming-soon"`).
- Put screenshots/covers in `assets/store/` and reference them in `cover` and `gallery`. If `cover` is left empty, a matching KAH blueprint preview is rendered automatically.
- Supports external checkout links (`buyUrl`, e.g. Gumroad / Lemon Squeezy), direct file download (`downloadUrl`), and automatic WhatsApp ordering.

## Arabic version (EN / AR button)
- The language button sits in the top bar. The choice is remembered on the visitor's browser.
- Arabic browsers open in Arabic automatically. Direct links: add `?lang=ar` or `?lang=en` to the address.
- English text lives in `index.html`; all Arabic text lives in `i18n.js` (one line per element). To change any Arabic wording, edit `i18n.js` only.
- Project descriptions in Arabic are in `i18n.js` under `projects`, matched by the project id from `data.js`.
