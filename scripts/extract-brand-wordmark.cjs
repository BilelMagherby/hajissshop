const fs = require('node:fs');
const path = require('node:path');

const directory = path.resolve(__dirname, '../src/assets/brand');
const logo = fs.readFileSync(path.join(directory, 'hajiss-logo.svg'), 'utf8');
const contours = logo.match(/\sd="([^"]+)"/)[1].match(/M[^M]+/g);

// Retain the original lower-row outlines, including the curved H and the A counter.
const lettering = contours.filter(contour => {
  const coordinates = contour.match(/-?\d*\.?\d+/g).map(Number);
  const ys = coordinates.filter((_, index) => index % 2 === 1);
  return Math.min(...ys) >= 200;
}).join(' ');

if (!lettering || contours.length !== 14) {
  throw new Error('Logo geometry changed; check the wordmark extraction boundaries.');
}

for (const [filename, color] of [
  ['hajiss-wordmark.svg', '#53301f'],
  ['hajiss-wordmark-light.svg', '#f4efe4'],
]) {
  fs.writeFileSync(path.join(directory, filename),
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="116" viewBox="0 208 640 116">\n  <title>HAJISS</title>\n  <path d="${lettering.trim()}" fill="${color}" fill-rule="evenodd"/>\n</svg>\n`);
}

console.log('Extracted the original HAJISS lettering without substituting any glyphs.');