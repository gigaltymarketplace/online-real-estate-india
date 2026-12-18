# Gigalty – Real Estate Marketplace (demo)

Multi-page static website. No build step, no dependencies.

| Page | File | Target keywords |
|---|---|---|
| Buy / Home | index.html | real estate marketplace, real estate platform, ... |
| Properties | properties.html | property listing site, real estate listings, ... |
| Agents | agents.html | real estate agents, licensed real estate agents, ... |
| Sell | sell.html | land for sale, house selling sites, ... |
| Solutions | solutions.html | links to all of the above |

Every page has a text block where keywords link to the page that targets them, plus a "Popular searches" footer with all keyword links.

## Run locally
Open `index.html` in a browser.

## Publish free on GitHub Pages
1. Create a repo (e.g. `gigalty`) and upload all files in this folder.
2. Settings → Pages → Deploy from a branch → `main` and `/ (root)` → Save.
3. Live in about a minute at `https://<username>.github.io/gigalty/`.

## Leads
Forms are on every page and in the "Get details" popup. Leads are saved only in the visitor's browser. To receive them by email, create a free form at formspree.io or web3forms.com and paste its URL into `LEAD_ENDPOINT` in `app.js`.
