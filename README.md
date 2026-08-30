# Eylül Talya Yücel — Portfolio

Static site, ready for GitHub Pages.

## Deploy
1. Upload the contents of this folder (not the folder itself) to the root of your repo.
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Site goes live at `https://<user>.github.io/<repo>/`.

`.nojekyll` is included so no file or folder is skipped by Jekyll.

## Structure
- `index.html` — home (hero, work, branding, strategy, about, contact)
- `about.html` — About / CV
- Product design: `vessels.html`, `velocity.html`, `cita.html`, `briquette-press.html`
- Brand identity: `orin.html`, `dome.html`, `best.html`, `nailon.html`
- Strategy & business design: `civic-canvas.html`, `good-plastic.html`, `corporate-artisan.html`, `lap-coffee.html`, `nourish.html`
- `css/` — `ds/` design-system tokens and component styles, `responsive.css`, `pages/` page-specific CSS
- `js/` — `support.js` (component runtime), `ds-bundle.js` (design-system components), one `<page>.js` per page holding that page's logic
- `assets/` — all images, by project

All internal links are relative, so the site works from a repo subpath.

## Images
Every image referenced by the pages is included (206 files in `assets/`). Nothing to upload separately.
