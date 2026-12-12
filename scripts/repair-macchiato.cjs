const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

// Run with ImageMagick installed: node scripts/repair-macchiato.cjs
// Use a silhouette, not a white-pixel threshold: the milk and glass are white too.
const root = path.resolve(__dirname, '..');
const original = path.join(root, 'src/assets/products/3305117.jpg');
const output = path.join(root, 'src/assets/cutouts/3305117.webp');
const svg = fs.readFileSync(path.join(__dirname, 'image-masks/macchiato.svg'), 'utf8');
const outline = svg.match(/\sd="([^"]+)"/)[1];
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'hajiss-picture-'));
const mask = path.join(scratch, 'mask.png');
const repaired = path.join(scratch, 'repaired.webp');
const convert = (...args) => execFileSync('convert', args, {
  env: { ...process.env, MAGICK_THREAD_LIMIT: '1' },
  stdio: 'inherit',
});

try {
  convert('-size', '2448x1632', 'xc:none', '-fill', 'white',
    '-draw', `scale 4,4 path '${outline}'`, '-resize', '612x408', mask);
  convert(original, mask, '-compose', 'CopyOpacity', '-composite',
    '-compose', 'Over', '-trim', '+repage', '-bordercolor', 'none', '-border', '14',
    '-define', 'webp:lossless=true', repaired);
  fs.copyFileSync(repaired, output);
  console.log('Repaired macchiato: intact milk, foam and glass; transparent background.');
} finally {
  fs.rmSync(scratch, { recursive: true, force: true });
}