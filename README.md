# Waymarker Preview

Static preview site for the free demos of **Waymarker Pixel Fonts** (Regular, free demo v1.1.0) and
**Waymarker Pixel UI Icons** (24-icon free demo).

- `index.html` - entry page
- `fonts/` - font tester (195 characters, read from the TTF cmap at build time)
- `icons/` - icon search (24 icons, 8 categories, 1x/2x/4x PNGs)
- `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll`

No build step is needed to serve the site: it is plain HTML, CSS and JavaScript. No external requests,
CDNs, web fonts from other hosts, analytics, cookies or local storage.

## Assets and licence

The font and icon files under `assets/fonts/` and `assets/icons/` are the unmodified files from the free demos.
They are included only so this site can display them. Their licences do not allow redistributing the font or icon
files themselves; do not copy them out of this repository. Get them from the itch.io pages:

- Fonts: https://preflightlab3d.itch.io/waymarker-pixel-fonts-4-readable-game-ui-fonts
- Icons: https://preflightlab3d.itch.io/waymarker-pixel-ui-icons-113-readable-16x16-game-ui-icons

The site's own HTML, CSS and JavaScript were written with AI assistance (Claude).

## Publishing

GitHub Pages, branch `main`, folder `/ (root)`. Expected URL: https://kokusaitomita-blip.github.io/preflight-lab-waymarker-preview/
