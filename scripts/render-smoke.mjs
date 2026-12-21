#!/usr/bin/env node
/**
 * Functional render test: server-renders every route through the real router
 * and fails if rendering throws or the output is missing key landmarks.
 */
import { createServer } from 'vite';

const routes = [
  { path: '/', mustContain: ['An icon', 'Book a stay', 'Find the Rio'] },
  { path: '/suites', mustContain: ['Go beyond', 'Remodeled King Suite', 'resort fee'] },
  { path: '/casino', mustContain: ['Play your way', 'William Hill Sportsbook', 'Rio Rewards'] },
  { path: '/dining', mustContain: ['High Stakes Vegas', 'Canteen Food Hall', 'VooDoo Lounge'] },
  { path: '/entertainment', mustContain: ['Penn &amp; Teller', 'WOW', 'Comedy Cellar', 'box office'] },
  { path: '/recreation', mustContain: ['Ipanema Pool', 'KISS World', 'Fitness center'] },
  { path: '/offers', mustContain: ['New Year', '45%', '35%'] },
  { path: '/gallery', mustContain: ['See the Rio', 'photos'] },
  { path: '/about', mustContain: ['An icon reborn', 'Destination by Hyatt', '48,166'] },
  { path: '/contact', mustContain: ['3700 W Flamingo', '702', 'Rio Rita'] },
  { path: '/no-such-page', mustContain: ['404', 'Back to homepage'] },
];

const server = await createServer({
  configFile: false,
  root: process.cwd(),
  logLevel: 'error',
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true },
  appType: 'custom',
});

let failed = false;

try {
  const { render } = await server.ssrLoadModule('/scripts/render-entry.tsx');

  for (const route of routes) {
    try {
      const html = render(route.path);
      const missing = route.mustContain.filter((needle) => !html.includes(needle));
      if (missing.length > 0) {
        failed = true;
        console.error(`✗ ${route.path} — missing: ${missing.join(', ')}`);
      } else if (html.length < 2000) {
        failed = true;
        console.error(`✗ ${route.path} — output suspiciously small (${html.length} bytes)`);
      } else {
        console.log(`✓ ${route.path} — rendered ${html.length.toLocaleString()} bytes`);
      }
    } catch (err) {
      failed = true;
      console.error(`✗ ${route.path} — threw:`, err);
    }
  }
} finally {
  await server.close();
}

if (failed) {
  console.error('\nRender smoke test FAILED');
  process.exit(1);
}
console.log('\n✓ All routes rendered successfully.');
