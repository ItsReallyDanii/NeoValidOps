# Neo ValidOps Website

Product website for **Neo ValidOps** — an AI reliability platform that turns AI-generated technical work into evidence-backed claims, validation records, and audit-ready project status.

**Product:** Neo ValidOps  
**Company:** Neo Technology Solutions LLC  
**Domain:** neovalidops.com

---

## Quick start

```bash
# Install dependencies (first time only)
npm install --legacy-peer-deps

# Start development server with live reload
npm run dev

# Build for production (unminified)
npm run build

# Build for production (minified CSS + JS)
npm run build:min
```

> `npm run dev` opens a browser-sync dev server at `http://localhost:3000` with hot reload.

---

## Technology stack

| Layer | Tool |
|---|---|
| HTML templating | Pug (gulp-pug) |
| Stylesheet | Sass → CSS via Dart Sass (gulp-sass@5 + sass) |
| JavaScript | Vanilla JS → Babel transpile |
| Build system | Gulp 4 |
| Dev server | BrowserSync |

---

## Project structure

```
solo-saas-html/
├── src/
│   ├── pug/                    # Page templates
│   │   ├── layouts/
│   │   │   ├── _layout.pug     # Base layout
│   │   │   ├── _mixins.pug     # Header, footer, badge mixins
│   │   │   └── _head.pug       # (legacy, replaced by _layout.pug)
│   │   ├── index.pug           # Home
│   │   ├── product.pug         # Product
│   │   ├── use-cases.pug       # Use Cases
│   │   ├── technology.pug      # Technology
│   │   ├── demo.pug            # Demo
│   │   ├── company.pug         # Company
│   │   ├── contact.pug         # Contact
│   │   ├── privacy.pug         # Privacy Policy
│   │   └── terms.pug           # Terms of Use
│   ├── sass/
│   │   ├── app.sass            # Entry point
│   │   ├── _variables.sass     # Colors, typography tokens
│   │   ├── _common.sass        # Global styles, utilities
│   │   ├── _modificators.sass  # Layout helpers, prose styles
│   │   ├── helpers/            # Reset, mixins
│   │   └── components/         # Header, footer, features, etc.
│   └── js/
│       └── app.js              # Mobile nav, smooth scroll, form handler
├── build/                      # Generated output (do not edit manually)
├── gulp/
│   ├── tasks/                  # Gulp task definitions
│   └── path/tasks.js           # Task loader list
├── content/
│   └── neovalidops/            # Source-of-truth copy files
├── gulpfile.js
└── package.json
```

---

## Pages

| File | Page | Route |
|---|---|---|
| `index.html` | Home | `/` |
| `product.html` | Product | `/product.html` |
| `use-cases.html` | Use Cases | `/use-cases.html` |
| `technology.html` | Technology | `/technology.html` |
| `demo.html` | Demo | `/demo.html` |
| `company.html` | Company | `/company.html` |
| `contact.html` | Contact | `/contact.html` |
| `privacy.html` | Privacy Policy | `/privacy.html` |
| `terms.html` | Terms of Use | `/terms.html` |

---

## Gulp tasks

| Task | Description |
|---|---|
| `gulp` (default) | Clean + build + watch + BrowserSync |
| `gulp build` | Clean + build unminified CSS/JS |
| `gulp build-min` | Clean + build minified CSS/JS |

---

## Known deprecation warnings

These warnings appear during build but are **non-blocking** — the output is valid:

- **`[legacy-js-api]`** — gulp-sass@5 internally uses Dart Sass legacy JS API. Will be resolved by migrating to `sass.compile()` directly.
- **`[import]`** — Sass `@import` is deprecated in Dart Sass 3.0.0. Can be migrated to `@use` / `@forward` when needed.
- **`[color-functions]`** — `lighten()` is deprecated. Can be replaced with `color.adjust($color, $lightness: N%)`.

None of these affect the current build output.

---

## Content source files

All page copy, tone rules, disclaimers, and positioning live in:

```
content/neovalidops/
├── 00-site-map.md
├── 01-home.md
├── 02-product.md
├── 03-use-cases.md
├── 04-technology.md
├── 05-demo.md
├── 06-company.md
├── 07-contact.md
├── 08-privacy.md
├── 09-terms.md
├── 10-style-rules.md
└── 11-application-positioning.md
```

Do not deviate from those files for product claims, disclaimers, or forbidden positioning.

---

## Contact email

The contact page uses `hello@neovalidops.com` as a placeholder.  
TODO: Replace with active domain email before launch.

---

## Legal

© 2026 Neo Technology Solutions LLC. Neo ValidOps is a product of Neo Technology Solutions LLC.
