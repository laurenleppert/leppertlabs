# leppertlabs.com

The website for Leppert Labs, Lauren Leppert’s one-person studio for her own apps and games. Static HTML built with Eleventy 2 and Nunjucks, intended for GitHub Pages at [leppertlabs.com](https://leppertlabs.com/). No JavaScript, cookies, analytics, forms, or backend.

## Development

```sh
npm ci
npm start          # dev server on port 8080
npm run build      # writes _site/
npm run check      # checks the built site: links, anchors, metadata, image alt and size, no em dashes
```

## Layout

| Location | Purpose |
| --- | --- |
| `src/index.njk` | Home, a quiet storefront: short first-person intro, Coastory featured, Games for Gramma as a compact card, a one-line about, contact |
| `src/apps/<slug>/` | Product page, `support/`, `privacy/`, and a directory data file |
| `src/support/`, `src/privacy/` | Support index with company contact details; privacy index and website notice |
| `src/_data/site.json` | Name, legal name, email, phone, correspondence address, URLs |
| `src/_data/apps.json` | The collection: status, platforms, links, screenshots |
| `src/_includes/` | `layouts/base.njk` (metadata, header, footer), `layouts/document.njk` (policies and support), partials |
| `css/site.css` | All styling. Light and dark follow the system setting |
| `fonts/` | Self-hosted Fredoka and Atkinson Hyperlegible Next, with their OFL licences |
| `images/` | Icons and screenshots; provenance in `images/README.md` |
| `docs/url-map.md` | New URLs, old-to-new mapping, links still to update, velocicoder.dev inventory |
| `docs/release.md` | Publishing, DNS, verification order, and Search Console ownership |

## Adding an app

Add an entry to `src/_data/apps.json`, then a folder under `src/apps/` following Games for Gramma. Only link to a store or download page that a member of the public can actually install from. Run `npm run build && npm run check` and look at the pages at phone and desktop widths in both themes before publishing.
