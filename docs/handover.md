# Handover document — Rio Hotel & Casino website concept

**Prepared by:** KERIFEM DIGITAL VENTURES
**Date:** 2026-12-13
**Status:** Complete, production-ready static site, pushed to GitHub.

> This is a **proposed commercial website**. It has not been commissioned, endorsed or approved
> by Rio Hotel & Casino or its operators. It is delivered as an independent concept that the
> business can review, adopt, or discard.

## 1. Deliverables checklist

| Deliverable | Status |
| --- | --- |
| Business discovery from the supplied Google Maps link | ✅ Rio Hotel & Casino, Las Vegas |
| Full site architecture (10 pages + 404) | ✅ |
| Homepage + all supporting pages | ✅ |
| Room catalogue with category filters | ✅ |
| Dining venue catalogue with filters | ✅ |
| Show line-up, recreation, offers, gallery | ✅ |
| Original premium design (type, colour, motion, imagery) | ✅ |
| Responsive navigation + strong mobile layout | ✅ |
| Accessible patterns (WCAG-oriented) | ✅ React + TypeScript + Vite + Tailwind CSS | ✅ |
| Motion + Lucide icons | ✅ |
| Modular components | ✅ |
| Static only — no DB/backend/auth/fake bookings | ✅ |
| Verified contact & map links | ✅ tel:, official booking, OSM embed, Maps short link |
| README + install + build instructions | ✅ `README.md` |
| SEO metadata (title/description/canonical/OG/JSON-LD) | ✅ `index.html` + `useSeo` |
| Sitemap & robots | ✅ `public/sitemap.xml`, `public/robots.txt` |
| Favicon | ✅ `public/favicon.svg` (original mark) |
| GitHub Pages deployment config | ✅ `.github/workflows/deploy.yml` + `public/404.html` |
| Netlify alternative config | ✅ `netlify.toml` |
| Tests: type-check, lint, build, routes, functional render | ✅ `docs/test-report.md` |
| Verified-source summary | ✅ `docs/verification.md` |

## 2. Repository & deployment

- **Repository:** https://github.com/FEMZYKENTLTD/Rio-Hotel-Casino
  (feature branch `arena/7f728e90-rio-hotel-casino`, merged to `main` via PR #1)
- **Primary live URL (GitHub Pages):** https://femzykentltd.github.io/Rio-Hotel-Casino/
  — workflow [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) builds with
  `VITE_BASE=/Rio-Hotel-Casino/` and publishes `dist/` on every push to `main`; deep links
  handled by `public/404.html` + inline restore script. Repository setting
  **Settings → Pages → Source: GitHub Actions** is enabled. (The Pages/environment settings
  APIs returned 403 for this project's CI token, so the source switch was done manually in
  the GitHub UI.)
- **Mirror live URL (Vercel):** https://rio-hotel-casino.vercel.app/ (project
  `rio-hotel-casino`, team `kerifem`; `vercel.json` supplies the SPA rewrite and headers).
  Canonical/SEO URLs point at the GitHub Pages address.
- **Netlify:** drop the repo in Netlify — `netlify.toml` handles build, publish and SPA
  fallback. No credentials or tokens exist anywhere in the repository.

## 3. How to run it

```bash
npm install
npm run dev        # development
npm test           # typecheck + lint + route checks + render smoke
npm run build      # production (set VITE_BASE for sub-path hosts)
npm run preview    # serve dist locally
```

## 4. Content policy applied

- Every business statement is sourced from the Google Maps listing or riolasvegas.com
  (mapping in `docs/verification.md`).
- **No** invented testimonials, products, services, prices, awards, staff, certifications,
  company history or guarantees.
- Booking, tickets, chat and rewards all hand off to the official property channels; the site
  itself stores nothing and processes nothing.
- Photography comes from the property’s public web presence for concept purposes; a production
  launch should swap in licensed brand assets supplied by the business.

## 5. Limitations

1. **Time-sensitive data** — offers, showtimes, pool-season status and review scores were
   captured on 2026-12-13. The site deliberately links out for live information rather than
   duplicating it, so it stays honest as facts change.
2. **Static SPA** — GitHub Pages cannot host a real booking engine; conversion happens on
   riolasvegas.com (by design and by policy).
3. **No browser automation in the build sandbox** — validated via strict TypeScript, ESLint,
   HTTP smoke tests and SSR render assertions; recommend a quick human visual pass after deploy.
4. **SEO of a client-rendered SPA on GitHub Pages** — meta tags update per route in the browser;
   for full crawler fidelity the business would later want prerendering or a framework with SSG
   (outside this static-scope brief).
5. **Third-party imagery licensing** — see §4.
6. External URLs could not be re-verified from the sandbox at build time (network restricted);
   they were verified by direct retrieval during research.

## 6. Suggested next steps for the business

1. Review the deployed site and this handover pack.
2. Supply official brand guidelines, licensed photography and copy for approval.
3. Connect the official booking engine (already linked) or an approved engine of record.
4. Decide on a domain; both GitHub Pages and Netlify configs are domain-ready.
5. Optionally enable Vercel later (`VITE_BASE=/`, build `npm run build`, output `dist`).
