// Draw the app icon (a mini ludu board with a die) and save PNGs for @capacitor/assets
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const C = ['#d8332a', '#1f9d55', '#f0b400', '#2a6fdb'];
// board drawn in a 600x600 box centred at (512,512)
const board = (s = 1) => `
<g transform="translate(512 512) scale(${s}) translate(-300 -300)">
  <rect x="0" y="0" width="600" height="600" rx="70" fill="#fbf3df"/>
  <rect x="30" y="30" width="230" height="230" rx="40" fill="${C[0]}"/>
  <rect x="340" y="30" width="230" height="230" rx="40" fill="${C[1]}"/>
  <rect x="340" y="340" width="230" height="230" rx="40" fill="${C[2]}"/>
  <rect x="30" y="340" width="230" height="230" rx="40" fill="${C[3]}"/>
  <polygon points="260,260 340,260 300,300" fill="${C[1]}"/>
  <polygon points="340,260 340,340 300,300" fill="${C[2]}"/>
  <polygon points="260,340 340,340 300,300" fill="${C[3]}"/>
  <polygon points="260,260 260,340 300,300" fill="${C[0]}"/>
  ${[[145, 145, 0], [455, 145, 1], [455, 455, 2], [145, 455, 3]].map(([x, y, c]) =>
    `<circle cx="${x}" cy="${y}" r="62" fill="#fffaf0"/><circle cx="${x}" cy="${y}" r="40" fill="${C[c]}" stroke="#2a1d10" stroke-width="8"/>`).join('')}
  <g transform="translate(300 300) rotate(-12)">
    <rect x="-95" y="-95" width="190" height="190" rx="36" fill="#fff" stroke="#2a1d10" stroke-width="10"/>
    ${[[-45, -45], [45, -45], [-45, 0], [45, 0], [-45, 45], [45, 45]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#c22a22"/>`).join('')}
  </g>
</g>`;
const svg = (bg, s) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">${bg}${board(s)}</svg>`);
const green = '<rect width="1024" height="1024" fill="#0b5d43"/>';

mkdirSync('assets', { recursive: true });
await sharp(svg(green, 1.35)).png().toFile('assets/icon-only.png');
await sharp(svg('', 1.0)).png().toFile('assets/icon-foreground.png');
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">${green}</svg>`)).png().toFile('assets/icon-background.png');
await sharp(svg(green, 0.9)).resize(2732, 2732, { fit: 'contain', background: '#0b5d43' }).png().toFile('assets/splash.png');
await sharp(svg(green, 0.9)).resize(2732, 2732, { fit: 'contain', background: '#0b5d43' }).png().toFile('assets/splash-dark.png');
console.log('icons drawn');
