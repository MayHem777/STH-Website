#!/usr/bin/env node
// One-off (Dec 2026): copy the live Squarespace /gallery photos into the new site, before the cutover
// switches Squarespace off.
//   node scripts/import-squarespace-gallery.mjs
// Reads the gallery section of https://www.sunshinetinyhouses.com.au/gallery (about 250 photos), downloads
// each one in Squarespace's order, skips exact duplicates (same file uploaded twice), turns it the right way
// up, resizes to max 1600 px and saves public/images/gallery/NNN.webp. Writes src/data/gallery-archive.json,
// which /gallery/ shows. Needs a network that can reach Squarespace (the cloud workspace can't).
// Safe to re-run: it rewrites the folder and the list from scratch. Each entry's 'type' (modular / thow, which
// gallery section it shows in) was then set by hand after looking at the photos (6 Dec 2026): re-running drops it.
import fs from 'node:fs';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const PAGE = 'https://www.sunshinetinyhouses.com.au/gallery';
const OUT = new URL('../public/images/gallery/', import.meta.url);
const DATA = new URL('../src/data/gallery-archive.json', import.meta.url);
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36' };

async function get(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const r = await fetch(url, { headers: UA });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) {
      if (attempt >= 3) throw new Error(`${url}: ${e.message}`);
      await new Promise((res) => setTimeout(res, 1500 * attempt));
    }
  }
}
const unescape = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const html = (await get(PAGE)).toString('utf8');
const start = html.search(/<section\b[^>]*class=["'][^"']*\bgallery-section\b/);
if (start < 0) { console.error('No gallery-section on the page: has the layout changed?'); process.exit(1); }
const next = html.indexOf('<section', start + 50);
const block = html.slice(start, next > 0 ? next : undefined);
const urls = [];
for (const [tag] of block.matchAll(/<img\b[^>]*>/g)) {
  const m = tag.match(/data-src=["']([^"']+)["']/) || tag.match(/\bsrc=["']([^"']+)["']/);
  if (!m) continue;
  let u = unescape(m[1]);
  if (u.startsWith('//')) u = 'https:' + u;
  if (u.includes('squarespace-cdn.com') && !urls.includes(u)) urls.push(u);
}
console.log(`${urls.length} photos in the gallery section`);
if (urls.length < 200) { console.error('Expected about 250 photos: stopping.'); process.exit(1); }

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const seen = new Set(), items = [];
for (const [i, u] of urls.entries()) {
  const base = u.split('?')[0];
  let buf;
  try { buf = await get(`${base}?format=2500w`); } catch { buf = await get(base); }
  const hash = crypto.createHash('sha256').update(buf).digest('hex');
  if (seen.has(hash)) { console.log(`  ${i + 1}: same file as an earlier photo, skipped`); continue; }
  seen.add(hash);
  const n = String(items.length + 1).padStart(3, '0');
  const info = await sharp(buf).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78 }).toFile(fileURLToPath(new URL(`${n}.webp`, OUT)));
  const original = decodeURIComponent(base.split('/').pop().replace(/\+/g, ' '));
  items.push({ src: `/images/gallery/${n}.webp`, width: info.width, height: info.height, original });
  console.log(`  ${n} ${info.width}x${info.height} ${original}`);
}
fs.writeFileSync(DATA, JSON.stringify(items, null, 1) + '\n');
console.log(`${items.length} photos saved to public/images/gallery/ (${urls.length - items.length} duplicates skipped)`);
