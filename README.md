# Rio Hotel & Casino — Website Concept

> **A proposed commercial website by KERIFEM DIGITAL VENTURES.**
> This project has **not** been commissioned, endorsed or approved by Rio Hotel & Casino, its
> owners or operators. All business facts come exclusively from the property’s
> [Google Maps listing](https://maps.app.goo.gl/z8W3F3FCK7LAB7iw7) and its associated website
> [riolasvegas.com](https://www.riolasvegas.com/).

**Live:** https://rio-hotel-casino.vercel.app/ (Vercel production) ·
**PR:** https://github.com/FEMZYKENTLTD/Rio-Hotel-Casino/pull/1

---

## 1. Business reference (verified)

| Field | Value | Source |
| --- | --- | --- |
| Business name | **Rio Hotel & Casino** | Google Maps listing |
| Category | 4-star hotel · casino hotel | Google Maps listing |
| Address | 3700 W Flamingo Rd, Las Vegas, NV 89103 | Listing + riolasvegas.com |
| Plus code | 4R97+F8 Las Vegas, Nevada | Listing |
| Coordinates | 36.1187296, −115.1866684 | Listing |
| Phone | (702) 777-7777 · toll free 866.746.7671 · casino 800.752.9746 | Listing + riolasvegas.com |
| Website | riolasvegas.com | Listing |
| Rating | 3.8 ★ (48,166 Google reviews) | Listing |
| Check-in / out | 4:00 PM / 11:00 AM | Listing |
| Description | “A vibrant casino resort a mile from The Strip, 4 miles from Harry Reid International Airport and 12 miles from Red Rock Canyon.” | Listing |

Full source-by-source mapping: [`docs/verification.md`](docs/verification.md).

## 2. What’s inside

- **10 routed pages + 404** — Home, Suites & Villas, Casino, Dining, Entertainment,
  Pool & Recreation, Offers, Gallery, About, Contact.
- **Catalogues** — filterable room categories (remodeled / premier / signature / villas),
  dining venues (restaurants, food hall, bars, quick bites), the full show line-up,
  recreation and resort facilities, official offers, and an 18-photo gallery with a
  keyboard-accessible lightbox.
- **Verified content only** — no invented prices, testimonials, staff, awards or services.
  Every fact traces to the listing or riolasvegas.com (see `docs/verification.md`).
- **Genuine contact pathways** — `tel:` links to the published numbers, official booking
  engine, box-office email, 24/7 chat, OpenStreetMap embed and verified Google Maps links.
  Nothing is faked: no booking forms, payments, logins or data storage.
- **Premium design** — “Masquerade Noir” direction: deep noir canvas, champagne gold with
  flamingo accents, Fraunces display type over Inter, editorial asymmetry, film-grain layer,
  marquee ribbons, scroll reveals, animated counters, page transitions.
- **Accessible & responsive** — skip link, landmarks, focus rings, ARIA on menus/accordion/
  lightbox/tabs, `prefers-reduced-motion` honoured, layouts from 360 px to wide desktop.

## 3. Tech stack

React 19 · TypeScript (strict) · Vite 7 · Tailwind CSS 4 · Motion · Lucide React ·
React Router 7 · ESLint 9 (flat config).

## 4. Development

```bash
npm install          # install dependencies
npm run dev          # dev server → http://localhost:5173
npm run preview      # serve the production build → http://localhost:4173
```

## 5. Quality gates

```bash
npm run typecheck    # tsc -b (strict)
npm run lint         # eslint
npm run check:routes # internal routes, image assets, external-link inventory
npm run render:smoke # server-renders every route and asserts key content
npm test             # all four in sequence
npm run build        # production build → dist/
```

See [`docs/test-report.md`](docs/test-report.md) for the latest results.

## 6. Production build

```bash
# GitHub Pages (sub-path /Rio-Hotel-Casino/)
VITE_BASE=/Rio-Hotel-Casino/ npm run build

# Netlify / any root-domain host
npm run build:netlify
```

`vite.config.ts` reads `VITE_BASE` (default `/`), so the same source builds for both hosts.

## 7. Deployment

### Vercel (live)

The site is deployed to **https://rio-hotel-casino.vercel.app/** from branch
`arena/7f728e90-rio-hotel-casino` (project `rio-hotel-casino`, team `kerifem`).
`vercel.json` provides the SPA rewrite (`/(.*) → /index.html`), cache headers and security
headers. To redeploy after a push: *Vercel dashboard → project → Deployments → … → Redeploy*,
or `create_deployment` via the Vercel API with `git_source.ref` set to the branch.

### GitHub Pages (configured, pending repository setting)

1. Push this repository to GitHub (`FEMZYKENTLTD/Rio-Hotel-Casino`).
2. Repository → **Settings → Pages → Source: GitHub Actions** (requires repository admin; the
   CI integration used during this project could not change that setting — all Pages settings
   API calls returned 403).
3. Also allow the branch in **Settings → Environments → github-pages → Deployment branches**
   (currently restricted to `main`), or merge PR #1 and deploy from `main`.
4. The workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) then runs
   type-check → lint → route checks → render smoke test → build, and publishes `dist/`.

Deep links are supported on GitHub Pages via the `public/404.html` + inline
restore-script pattern (spa-github-pages), so `/Rio-Hotel-Casino/suites` loads directly.

### Netlify (alternative)

`netlify.toml` is included: build `npm run build:netlify`, publish `dist/`, SPA redirect
`/* → /index.html 200`. No account or token is stored in this repository.

### Vercel (optional)

If Vercel capacity exists later: Framework **Vite**, build `npm run build`,
output `dist`, environment variable `VITE_BASE=/`. Not configured here — no accounts were
created for this project.

## 8. Project structure

```
├── .github/workflows/deploy.yml   # build + test + GitHub Pages deploy
├── docs/
│   ├── verification.md            # fact-by-fact source mapping
│   ├── test-report.md             # test evidence
│   └── handover.md                # delivery notes & limitations
├── public/
│   ├── 404.html                   # GitHub Pages SPA fallback
│   ├── favicon.svg                # masquerade-mask favicon
│   ├── robots.txt · sitemap.xml   # SEO
│   ├── site.webmanifest
│   └── images/                    # 24 optimised photographs
├── scripts/
│   ├── check-routes.mjs           # route/asset/link checker
│   ├── render-smoke.mjs           # SSR functional test of all routes
│   └── render-entry.tsx
├── src/
│   ├── components/
│   │   ├── layout/                # Navbar, Footer, transitions, scroll restore
│   │   └── ui/                    # heroes, tabs, accordion, lightbox, counters…
│   ├── data/
│   │   ├── business.ts            # verified business facts (single source of truth)
│   │   └── content.ts             # rooms, venues, shows, offers, gallery…
│   ├── hooks/useSeo.ts            # per-route title/description/canonical
│   ├── pages/                     # 10 pages + NotFound
│   └── styles/index.css           # Tailwind 4 theme & design tokens
├── index.html                     # SEO meta, JSON-LD (Hotel), fonts, redirect script
├── netlify.toml
└── vite.config.ts
```

## 9. SEO & static files

- Unique `<title>` + meta description + canonical per route (updated client-side).
- Open Graph / Twitter cards, `Hotel` JSON-LD with the verified address, geo, phones,
  check-in/out and Google review rating.
- `public/robots.txt` and `public/sitemap.xml` listing every route.
- `public/favicon.svg` — original masquerade-mask mark.

## 10. Limitations

- **Static concept only** — no backend, database, auth or storage (by design). Booking,
  tickets and rewards happen on the official Rio channels.
- **Imagery** — photographs are drawn from the property’s public web presence for this
  proposal; a production site would use licensed brand assets.
- **Time-sensitive content** — offers, showtimes, pool-season status and review scores were
  captured on **2026-12-13** and will change; the site links to official pages for live data.
- **No headless browser in CI sandbox** — visual QA was done through strict responsive
  classes, SSR render checks and HTTP smoke tests; a human should eyeball the deployed site.
- External link *availability* was verified during research by fetching the sources; the
  sandbox cannot re-request arbitrary hosts at build time.

## 11. Handover

Delivery notes, the verified-source summary, the test report and next steps live in
[`docs/handover.md`](docs/handover.md).

---

© 2026 KERIFEM DIGITAL VENTURES — proposed concept. Not affiliated with the property.
