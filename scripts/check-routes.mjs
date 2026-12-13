#!/usr/bin/env node
/**
 * Static route & asset consistency checks for the Rio Hotel & Casino site.
 *
 * 1. Every internal route used in Link/to= exists in the router (src/App.tsx).
 * 2. Every local image referenced in src/ exists in public/images/.
 * 3. External http(s) links found in src/ are listed for the test report
 *    (their availability was verified during source research).
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.cwd());
const srcDir = join(root, 'src');
const publicImages = join(root, 'public', 'images');

const errors = [];
const warnings = [];

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry)) out.push(full);
  }
  return out;
}

const files = walk(srcDir);
const appTsx = readFileSync(join(srcDir, 'App.tsx'), 'utf8');

// --- 1. Router routes ------------------------------------------------------
const routePaths = new Set();
for (const m of appTsx.matchAll(/path="([^"]+)"/g)) routePaths.add(m[1]);
if (!routePaths.has('*')) errors.push('Router is missing a catch-all "*" route.');

const declaredPages = new Set(
  [...appTsx.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1]),
);

// --- 2 & 3. Collect links from source --------------------------------------
const internalTos = new Set();
const localImages = new Set();
const externalLinks = new Set();

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const rel = file.slice(root.length + 1);

  for (const m of text.matchAll(/\bto="([^"]+)"/g)) internalTos.add(`${rel} → ${m[1]}`);
  for (const m of text.matchAll(/\bto=\{`([^`]+)`\}/g)) {
    if (!m[1].startsWith('http')) internalTos.add(`${rel} → ${m[1]}`);
  }
  for (const m of text.matchAll(/href="(\/[^"]+)"/g)) internalTos.add(`${rel} → ${m[1]}`);
  for (const m of text.matchAll(/['"](images\/[^'"]+)['"]/g)) localImages.add(`${rel} :: ${m[1]}`);
  for (const m of text.matchAll(/https?:\/\/[^\s"'`)]+/g)) {
    const url = m[0].replace(/[.,]$/, '');
    if (!url.includes('openstreetmap.org/export/embed')) externalLinks.add(url);
  }
}

for (const entry of internalTos) {
  const [file, to] = entry.split(' → ');
  if (to.startsWith('/')) {
    const path = to.split('#')[0].split('?')[0];
    if (path && path !== '/' && !declaredPages.has(path)) {
      errors.push(`${file}: link to unknown route "${to}"`);
    }
  }
}

for (const entry of localImages) {
  const [file, img] = entry.split(' :: ');
  if (!existsSync(join(publicImages, img.replace('images/', '')))) {
    errors.push(`${file}: missing image public/${img}`);
  }
}

// --- Report -----------------------------------------------------------------
const uniqueExternal = [...externalLinks].sort();

console.log('Route check');
console.log(`  routes declared : ${[...declaredPages].join(', ')}`);
console.log(`  internal links  : ${internalTos.size}`);
console.log(`  local images    : ${localImages.size}`);
console.log(`  external links  : ${uniqueExternal.length}`);
for (const url of uniqueExternal) console.log(`    - ${url}`);

if (warnings.length) {
  console.log('\nWarnings:');
  for (const w of warnings) console.log(`  ! ${w}`);
}

if (errors.length) {
  console.error('\nErrors:');
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}

console.log('\n✓ All route and asset checks passed.');
