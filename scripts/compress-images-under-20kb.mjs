/**
 * Compress key public images to WebP ≤ 20KB at display sizes.
 * Usage: npm run compress-images
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, '../public');
const MAX_BYTES = 20 * 1024;

const JOBS = [
  ['images/booking-pests/cockroach.jpg', 'images/booking-pests/cockroach.webp', 160],
  ['images/booking-pests/bedbug.jpg', 'images/booking-pests/bedbug.webp', 160],
  ['images/booking-pests/termite.jpg', 'images/booking-pests/termite.webp', 160],
  ['images/booking-pests/rodent.jpg', 'images/booking-pests/rodent.webp', 160],
  ['images/booking-pests/mosquito.jpg', 'images/booking-pests/mosquito.webp', 160],
  ['images/booking-pests/woodborer.jpg', 'images/booking-pests/woodborer.webp', 160],
  ['images/hero-home.png', 'images/hero-home.webp', 900],
  ['images/pestcontrol99-logo-v5.webp', 'images/pestcontrol99-logo-v5.webp', 440],
  ['images/hero-banner.png', 'images/hero-banner.webp', 480],
  ['images/hero-banner-desktop.png', 'images/hero-banner-desktop.webp', 900],
];

async function under20(input, output, maxW) {
  let quality = 65;
  let width = maxW;
  let buf;
  for (let i = 0; i < 20; i += 1) {
    buf = await sharp(input)
      .rotate()
      .resize({ width: Math.max(64, Math.round(width)), withoutEnlargement: true })
      .webp({ quality: Math.max(20, Math.round(quality)), effort: 4 })
      .toBuffer();
    if (buf.length <= MAX_BYTES) break;
    if (quality > 34) quality -= 8;
    else {
      width *= 0.82;
      quality = Math.max(24, quality - 2);
    }
  }
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, buf);
  const meta = await sharp(buf).metadata();
  return { bytes: buf.length, width: meta.width, height: meta.height };
}

const rows = [];
for (const [inn, out, mw] of JOBS) {
  const inputPath = path.join(PUBLIC, inn);
  const outputPath = path.join(PUBLIC, out);
  try {
    await fs.access(inputPath);
  } catch {
    rows.push({ in: inn, status: 'missing' });
    continue;
  }
  const before = (await fs.stat(inputPath)).size;
  const result = await under20(inputPath, outputPath, mw);
  rows.push({
    in: inn,
    out,
    beforeKb: +(before / 1024).toFixed(1),
    afterKb: +(result.bytes / 1024).toFixed(1),
    dims: `${result.width}x${result.height}`,
    ok: result.bytes <= MAX_BYTES,
  });
}
console.table(rows);
if (rows.some((r) => r.ok === false)) process.exitCode = 1;
