import { readdir, stat, mkdir } from 'node:fs/promises';
import { join, extname, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
const SOURCE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);
const VARIANTS = [
  { name: 'sm', width: 800, quality: 74 },
  { name: 'md', width: 1400, quality: 78 },
  { name: 'lg', width: 2200, quality: 82 },
];
const isVariant = (file) => /-(sm|md|lg)\.webp$/i.test(file);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (SOURCE_EXT.has(extname(entry.name).toLowerCase()) && !isVariant(entry.name)) out.push(full);
  }
  return out;
}

const mtime = async (file) => stat(file).then((s) => s.mtimeMs).catch(() => 0);

async function main() {
  let files;
  try {
    files = await walk(ROOT);
  } catch {
    console.log('optimize-images: no public/images folder, nothing to do.');
    return;
  }

  let made = 0;
  let before = 0;
  let after = 0;

  for (const file of files) {
    const base = join(dirname(file), basename(file, extname(file)));
    const sourceTime = await mtime(file);
    for (const v of VARIANTS) {
      const target = `${base}-${v.name}.webp`;
      if ((await mtime(target)) >= sourceTime) continue;
      try {
        await mkdir(dirname(target), { recursive: true });
        await sharp(file, { limitInputPixels: false })
          .rotate()
          .resize({ width: v.width, withoutEnlargement: true })
          .webp({ quality: v.quality, effort: 5 })
          .toFile(target);
        made++;
        if (v.name === 'sm') {
          before += (await stat(file)).size;
          after += (await stat(target)).size;
        }
      } catch (error) {
        console.warn(`optimize-images: skipped ${file} (${error.message})`);
        break;
      }
    }
  }

  if (made === 0) console.log(`optimize-images: ${files.length} images, all copies up to date.`);
  else {
    const mb = (n) => (n / 1048576).toFixed(1);
    console.log(`optimize-images: created ${made} copies. Card images: ${mb(before)} MB -> ${mb(after)} MB.`);
  }
}

// Never stop the site from building because of an image problem.
main().catch((error) => console.warn('optimize-images failed:', error.message));
