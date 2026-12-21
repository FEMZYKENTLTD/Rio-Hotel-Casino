# Test report

**Date:** 2026-12-13 · **Branch:** `arena/7f728e90-rio-hotel-casino` · **Node:** v22.22.3 · **npm:** 10.9.8

All gates below were executed in the project sandbox and again by CI
(`.github/workflows/deploy.yml`) before every deploy.

| # | Gate | Command | Result |
| --- | --- | --- | --- |
| 1 | TypeScript (strict, project refs) | `npm run typecheck` | ✅ 0 errors |
| 2 | ESLint (flat config, react-hooks, TS rules) | `npm run lint` | ✅ 0 errors, 0 warnings |
| 3 | Route & asset checker | `npm run check:routes` | ✅ 11 routes, 46 image refs, 73 external links inventoried; all local images exist; no unknown internal routes |
| 4 | Render smoke test (SSR through the real router) | `npm run render:smoke` | ✅ all 11 routes render, key content assertions pass (46,718 B home … 10,996 B 404) |
| 5 | Production build (GH Pages base) | `VITE_BASE=/Rio-Hotel-Casino/ npm run build` | ✅ 3.3 s — index.html 5.5 kB, CSS 47.8 kB (8.2 kB gz), JS 518 kB (157 kB gz) |
| 6 | Production build (root base, Netlify) | `npm run build:netlify` | ✅ |

## HTTP smoke test (preview server, `vite preview`)

| Path | Status | Asset / content checks |
| --- | --- | --- |
| `/` | 200 | CSS + JS bundles 200 |
| `/suites` `/casino` `/dining` `/entertainment` `/recreation` `/offers` `/gallery` `/about` `/contact` | 200 | SPA fallback OK |
| `/nonexistent` | 200 (SPA) → client renders 404 page | render smoke test ✅ |
| `/images/hero-exterior.jpg` … (6 sampled) | 200 | |
| `/sitemap.xml` `/robots.txt` `/favicon.svg` | 200 | |

## Render smoke assertions (excerpt)

```
✓ /            rendered 46,718 bytes   (hero, booking CTA, visit section)
✓ /suites      rendered 50,199 bytes   (room catalogue + resort fee)
✓ /casino      rendered 32,440 bytes   (games, sportsbook, rewards)
✓ /dining      rendered 48,468 bytes   (venue catalogue)
✓ /entertainment rendered 40,482 bytes (shows, box office, policies)
✓ /recreation  rendered 25,146 bytes   (pool, fitness, accessibility)
✓ /offers      rendered 27,537 bytes   (5 official offers)
✓ /gallery     rendered 37,263 bytes   (18 photos + lightbox)
✓ /about       rendered 27,388 bytes   (story, ratings, directory)
✓ /contact     rendered 26,708 bytes   (phones, chat, map, FAQ)
✓ /no-such-page rendered 10,996 bytes  (404)
```

## Responsive / accessibility review

- Breakpoints used: 360 (base) → 640 → 768 → 1024 → 1280; all grids collapse to 1–2 columns,
  navigation switches to a full-screen animated menu below `lg`.
- Fluid display type via `clamp()` (no overflow at 320–390 px).
- Skip-to-content link, landmark elements, `aria-*` on menu dialog, accordion (`aria-expanded` /
  `aria-controls`), filter tabs (`role="tablist"`), lightbox (`role="dialog"`, arrow + Esc keys),
  iframes titled, decorative images `aria-hidden`.
- `prefers-reduced-motion`: global CSS guard + `MotionConfig reducedMotion="user"` + counter
  short-circuit.
- Colour: cream `#F5EFE6` and gold `#E8B968` on noir `#0B0A0F` (both ≥ 7:1 contrast);
  noir-on-gold buttons ≥ 7:1.

## External links

73 unique external URLs are inventoried by `check:routes`. All `riolasvegas.com` destinations,
the Google Maps short link, reservations engine and chat subdomain were opened during research
(they are copied from pages fetched from those sources). The sandbox blocks arbitrary outbound
hosts at build time, so re-pinging them is done from the deployed site, not CI.

## Known gaps

- No headless-browser screenshot pass (browser binaries unavailable in the sandbox) — visual QA
  relies on the checks above; recommend a quick human pass on the deployed URL.
- Canonical/OG/sitemap URLs target the primary deployment
  `https://femzykentltd.github.io/Rio-Hotel-Casino/`; the Vercel mirror
  `https://rio-hotel-casino.vercel.app/` serves the same build as a convenience URL.

## Live deployment verification (Vercel production, 2026-12-13)

Deployment `dpl_8CA6W6RTHMTR9zVm17LCaE4q79fU` (commit `15d922e`, branch
`arena/7f728e90-rio-hotel-casino`) reached **READY / PROMOTED**; production alias
`https://rio-hotel-casino.vercel.app` assigned. Verified by fetching the live site:

| Check | Result |
| --- | --- |
| `/` homepage: title, hero, marquee, sections, internal + external links | ✅ |
| Deep links `/suites`, `/casino`, `/gallery`, `/about`, `/contact` (SPA rewrite via `vercel.json`) | ✅ |
| Per-route `<title>`/meta correct on every verified route | ✅ |
| Images served from `/images/*`; `tel:`, reservations engine, Maps short link present | ✅ |

Two URLs fetched **before** the first rewrite-enabled deployment returned 404 (the deployment
had no SPA fallback yet); re-fetching them after deployment succeeded — transitional, not a
code defect.
