// Makes the web versions of the artwork in assets-src/: WebP at a few widths, plus
// src/data/images.json with each picture's size and average colour (used by <Img>).
// Run `npm run images` after adding a file and its line below. Unchanged files are skipped.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'assets-src', 'projects');
const OUT = join(root, 'public', 'img');
const MANIFEST = join(root, 'src', 'data', 'images.json');
const WIDTHS = [480, 960, 1600, 2400];

/** key → source file, or [source file, { crop: [x, y, w, h] as fractions, max: widest version }] */
const LIST = {};
const add = (folder, out, names, opts) => {
  for (const [name, file, own] of names.map((n) => (Array.isArray(n) ? n : [n, `${n}.jpg`])))
    LIST[`${out}/${name}`] = [join(folder, file), { ...opts, ...own }];
};

add('subculture', 'subculture', ['desktop-01', 'desktop-02', 'desktop-03', 'desktop-04', 'desktop-05', 'desktop-06', 'desktop-07', 'phone-01', 'phone-02', 'phone-03', 'scroll-poster']);
add('bimacme-website', 'bimacme-website', ['hero', 'services', 'manor-road', 'portal', 'aparthotel', 'clients', 'why', 'blog', 'close', 'phone-hero', 'phone-services', 'phone-project', 'phone-blog'].map((n) => [n, `live-${n}.jpg`, n.startsWith('phone') ? {} : { crop: [0, 0, 0.988, 1] }])); // the crop removes the scrollbar
add('mi-cocina', 'mi-cocina', ['hero', 'intro', 'menu', 'hello', 'party', 'map', 'close', 'phone-hero', 'phone-menu', 'phone-map', 'phone-hello'].map((n) => [n, `live-${n}.jpg`]));
add('mi-cocina-calendar', 'calendar', ['mock-wall', 'mock-row', 'mock-table', '00-cover', '01-january', '02-february', '03-march', '04-april', '05-may', '06-june', '07-july', '08-august', '09-september', '10-october', '11-november', '12-december', '13-back-page']);
add('krisala-hiranandani', 'krisala', [
  ['film', 'youtube_hero_poster.jpg', { crop: [0.032, 0.058, 0.936, 0.93] }],
  ...Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(2, '0')).map((n) => [`post-${n}`, `ig_asset_${n}.jpg`]),
]);
add('bimacme-videos', 'bimacme-videos', ['company-film', 'five-steps', 'shop-drawings', 'beyond-clash-reports', 'fire-strategy', 'brand-showreel', 'card']);
add('bimacme', 'bimacme', [...['01', '02', '03', '04', '05', '06', '09', '11', '12'].map((n) => [n, `image-${n}.jpg`]), 'mock-envelope', 'mock-folder', 'mock-id-card']);

const slide = (n) => `imgi_${n}_image.webp`;
const photo = { crop: [0.189, 0.14, 0.622, 0.785], max: 1600 };
add('sangreen', 'sangreen', [
  ['cover', slide(3)], ['logo', slide(6)], ['anatomy', slide(7)], ['grid', slide(9)], ['clear-space', slide(14)], ['sizes', slide(15)],
  ['misuse', slide(17)], ['type', slide(19)], ['palette', slide(21)], ['card-spec', slide(23)], ['letterhead-spec', slide(26)],
  ['card', slide(25), photo], ['letterhead', slide(28), photo], ['envelope', slide(31), photo], ['id-card', slide(37), photo],
  ['folder', slide(38), photo], ['cap', slide(42), { crop: [0.287, 0.08, 0.673, 0.8], max: 1600 }], ['polo', slide(43)], ['gifts', slide(44)],
], { max: 1600 });
add('sangreen-renewables', 'renewables', [
  ['cover', slide(3)], ['logo', slide(4)], ['construction', slide(5)], ['construction-2', slide(6)], ['sizes', slide(7)], ['palette', slide(9)], ['type', slide(10)],
  ['cards', slide(11)], ['letterhead', slide(12)], ['id-card', slide(13)], ['badges', slide(15)], ['brochure', slide(16)], ['stand', slide(17)], ['stand-2', slide(18)],
  ['mission-wall', slide(20)], ['logo-wall', slide(21)], ['turbine-wall', slide(22)], ['quote-wall', slide(23)], ['ladder-wall', slide(24)], ['corridor', slide(25)],
], { max: 1600 });
add('siddhivinayak-precast', 'siddhivinayak', [
  ['cover', 'cover-brandkit.jpg'], ['foundation', 'foundation-about.jpg'], ['logo', 'logo-identity.jpg'], ['palette', 'color-palette.jpg'], ['weights', 'typeface-weights.jpg'], ['type', 'typography-ubuntu.jpg'],
  ['card', 'mockup-businesscard.jpg', { crop: [0.055, 0.355, 0.432, 0.547] }], ['letterhead', 'mockup-letterhead.jpg', { crop: [0.386, 0.1, 0.535, 0.795] }],
  ['envelope', 'mockup-envelope.jpg', { crop: [0.337, 0.145, 0.6, 0.71] }], ['id-card', 'mockup-idcard.jpg', { crop: [0.337, 0.145, 0.6, 0.71] }],
], { max: 1600 });
add('social-media-creatives', 'social', [
  ['bandhan', '02-bandhan-mockup.png'], ['bandhan-grid', '03-bandhan-grid.png'], ['central-park', '04-centralpark-mockup.png'], ['central-park-grid', '05-centralpark-grid.png'],
  ['parc-estique', '06-parcestique-mockup.png'], ['smart-bazaar', '07-smartbazaar-mockup.png'], ['bandish', '08-bandish-mockup.png'], ['bandish-grid', '09-bandish-grid.png'],
], { max: 1600 });
add('soma-cafe', 'soma', [
  ['storefront', '01-storefront-hero.jpg'], ['wordmark', '02-wordmark-monogram.jpg'], ['construction', '03-logo-construction.jpg'], ['cards', '04-business-cards.jpg'], ['envelopes', '05-envelopes.jpg'],
  ['a-frame', '06-sidewalk-cruffin.jpg'], ['plate', '07-dining-tableware.jpg'], ['chef', '08-chef-vansh.png'], ['baker', '09-baker-craft.png'], ['burger', '11-artisan-burger.jpg'],
  ['tote', '13-takeaway-tote.jpg'], ['tea', '14-tea-service.jpg'], ['cruffin', '15-packaged-cruffin.jpg'],
], { max: 1600 });

add('butta-burger', 'butta', [
  ...['2-1', '3-1', '4-1', '6-1'].map((n) => [`post-${n}`, `post-${n}.jpg`]), ...['2-1', '2-2', '3', '4', '6', '6-2', '6-4', '6-6'].map((n) => [`nov-${n}`, `nov-${n}.png`]),
  'reel', 'student-deal', 'game',
], { max: 1080 });
add('burgyard', 'burgyard', [
  ...['1', '2', '3', '4'].map((n) => [`fries-${n}`, `fries-${n}.png`]), ...['01', '02', '04', '06-2'].map((n) => `post-${n}`),
  ['box', 'box-1.png', { max: 1600 }],
], { max: 1080 });
add('tellerra', 'tellerra', [
  'card', 'film', ...['cap', 'crate', 'packaging', 'pin', 'shirt', 'tote'].map((n) => [n, `${n}.png`]),
  ...['name', 'logo-variations', 'logo-construction', 'logo-marathi', 'logo-matrix', 'visual-pattern', 'visual-icons', 'type-khand', 'app-social', 'app-web'].map((n) => [n, `page-${n}.jpg`]),
], { max: 1920 });

// Mock-ups made for the project cards.
add('bimacme', 'bimacme', ['thumb']);
add('sangreen', 'sangreen', ['thumb']);
add('sangreen-renewables', 'renewables', ['thumb']);
add('siddhivinayak-precast', 'siddhivinayak', ['thumb']);
add('mi-cocina-calendar', 'calendar', ['thumb']);
add('social-media-creatives', 'social', ['thumb']);

add('tumul', 'tumul', ['portrait']);

// 1200 × 900 pictures for link previews (WhatsApp, LinkedIn, Google), cut from the top of the source.
const COVERS = {
  'mi-cocina-calendar': 'mi-cocina-calendar/thumb.jpg',
  'bimacme-videos': 'bimacme-videos/card.jpg',
  bimacme: 'bimacme/thumb.jpg',
  'sangreen-logistics': 'sangreen/thumb.jpg',
  'sangreen-future-renewables': 'sangreen-renewables/thumb.jpg',
  'sidhivinayak-precast': 'siddhivinayak-precast/thumb.jpg',
  'social-media-creatives': 'social-media-creatives/thumb.jpg',
  'tellerra-agri': 'tellerra/card.jpg',
};

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const next = {};
let made = 0;

const run = async (key) => {
  const [file, { crop, max = 2400 }] = LIST[key];
  const src = join(SRC, file);
  const stamp = `${statSync(src).size}:${crop ?? ''}:${max}`;
  const old = manifest[key];
  if (old?.stamp === stamp && old.s.every((w) => existsSync(join(OUT, `${key}-${w}.webp`)))) {
    next[key] = old;
    return;
  }
  let input = sharp(src, { limitInputPixels: false }).flatten({ background: '#ffffff' });
  let { width: w, height: h } = await sharp(src).metadata();
  if (crop) {
    const box = { left: Math.round(crop[0] * w), top: Math.round(crop[1] * h), width: Math.round(crop[2] * w), height: Math.round(crop[3] * h) };
    input = input.extract(box);
    ({ width: w, height: h } = box);
  }
  const widest = Math.min(w, max);
  const s = [...WIDTHS.filter((x) => x < widest * 0.9), widest];
  mkdirSync(dirname(join(OUT, key)), { recursive: true });
  const base = await input.toBuffer();
  await Promise.all(s.map((x) => sharp(base).resize({ width: x }).webp({ quality: x > 1000 ? 78 : 80, effort: 4 }).toFile(join(OUT, `${key}-${x}.webp`))));
  const { data } = await sharp(base).resize(1, 1).raw().toBuffer({ resolveWithObject: true });
  next[key] = { w: widest, h: Math.round((h * widest) / w), c: '#' + [...data.subarray(0, 3)].map((v) => v.toString(16).padStart(2, '0')).join(''), s, stamp };
  made++;
};

const keys = Object.keys(LIST);
const queue = [...keys];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await run(queue.shift()); }));
writeFileSync(MANIFEST, '{\n' + keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(next[k])}`).join(',\n') + '\n}\n');
for (const [name, file] of Object.entries(COVERS))
  await sharp(join(SRC, file)).resize(1200, 900, { fit: 'cover' }).jpeg({ quality: 84, mozjpeg: true }).toFile(join(root, 'public', 'covers', `${name}.jpg`));
console.log(`${made} pictures made, ${keys.length - made} unchanged`);
