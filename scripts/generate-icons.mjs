import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcDir = resolve(__dirname, '../src/assets/icons');
const outDir = srcDir;

const icons = [
  { name: 'eye', svg: 'eye.svg', png: 'eye.png' },
  { name: 'eye-off', svg: 'eye-off.svg', png: 'eye-off.png' },
];

async function generate() {
  for (const icon of icons) {
    const svgPath = resolve(srcDir, icon.svg);
    const outPath = resolve(outDir, icon.png);
    const svg = await readFile(svgPath);

    await sharp(svg)
      .resize(24, 24, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(outPath);

    console.log(`Generated: ${outPath}`);
  }
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
