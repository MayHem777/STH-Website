// Responsive images (SEO audit 2026-12-06).
// Photos live in public/ and every page used the full 1,200-1,440 px file, so phones downloaded
// two to four times the pixels they show (Lighthouse "properly size images", slow mobile LCP).
// After the build, this makes smaller WebP copies of each photo an <img> uses (480, 800, 1200 px
// wide, never wider than the original) and adds srcset to the tag, so the browser picks the
// smallest one that is sharp on that screen. The original file stays where it was, so lightbox
// "full size" links, Open Graph images and old links keep working.
// A tag that sets its own sizes keeps it; otherwise sizes="100vw" (never too small).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const WIDTHS = [480, 800, 1200];
const IMG_RE = /<img\b[^>]*>/g;
const SRC_RE = /\ssrc="(\/(?:images|photos)\/[^"?#]+\.(?:webp|jpe?g|png))"/i;
const CACHE = path.resolve('node_modules/.cache/sth-responsive');

function htmlFiles(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) htmlFiles(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function responsiveImages() {
  return {
    name: 'sth-responsive-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = dir instanceof URL ? dir.pathname : String(dir);
        fs.mkdirSync(CACHE, { recursive: true });
        const variants = new Map(); // src -> srcset string, or null when no smaller copy is needed
        let made = 0;

        async function srcsetFor(src) {
          if (variants.has(src)) return variants.get(src);
          let result = null;
          const file = path.join(dist, decodeURIComponent(src));
          if (fs.existsSync(file)) {
            try {
              const { width } = await sharp(file).metadata();
              const widths = WIDTHS.filter((w) => w < width * 0.9);
              if (width && widths.length) {
                const hash = crypto.createHash('md5').update(fs.readFileSync(file)).digest('hex').slice(0, 12);
                const parts = [];
                for (const w of widths) {
                  const rel = src.replace(/\.(webp|jpe?g|png)$/i, `-${w}w.webp`);
                  const out = path.join(dist, decodeURIComponent(rel));
                  const key = `${hash}_${w}.webp`;
                  const cached = path.join(CACHE, key);
                  if (!fs.existsSync(cached)) {
                    await sharp(file).resize({ width: w }).webp({ quality: 74 }).toFile(cached);
                    made++;
                  }
                  fs.copyFileSync(cached, out);
                  parts.push(`${rel} ${w}w`);
                }
                parts.push(`${src} ${width}w`);
                result = parts.join(', ');
              }
            } catch (e) {
              logger.warn(`${src}: ${e.message}`);
            }
          }
          variants.set(src, result);
          return result;
        }

        // Make the copies first, several photos at a time
        const files = htmlFiles(dist);
        const srcs = new Set();
        for (const f of files) {
          for (const [tag] of fs.readFileSync(f, 'utf8').matchAll(IMG_RE)) {
            const m = !/\ssrcset=/i.test(tag) && tag.match(SRC_RE);
            if (m) srcs.add(m[1]);
          }
        }
        const queue = [...srcs];
        await Promise.all(Array.from({ length: 6 }, async () => {
          while (queue.length) await srcsetFor(queue.shift());
        }));

        let tags = 0;
        for (const f of files) {
          const html = fs.readFileSync(f, 'utf8');
          const found = [...html.matchAll(IMG_RE)];
          if (!found.length) continue;
          const reps = new Map();
          for (const [tag] of found) {
            if (/\ssrcset=/i.test(tag) || reps.has(tag)) continue;
            const m = tag.match(SRC_RE);
            if (!m) continue;
            const set = await srcsetFor(m[1]);
            if (!set) continue;
            const sizes = /\ssizes=/i.test(tag) ? '' : ' sizes="100vw"';
            reps.set(tag, tag.replace(/^<img\b/, `<img srcset="${set}"${sizes}`));
          }
          if (!reps.size) continue;
          let next = html;
          for (const [from, to] of reps) next = next.split(from).join(to);
          fs.writeFileSync(f, next);
          tags += reps.size;
        }
        logger.info(`srcset added to ${tags} image tags (${variants.size} photos, ${made} new copies)`);
      },
    },
  };
}
