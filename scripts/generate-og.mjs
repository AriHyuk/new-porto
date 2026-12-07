import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const WIDTH = 1200;
const HEIGHT = 630;
const AVATAR_SRC = path.resolve('public/images/profile/avatar.webp');
const OUT_PATH = path.resolve('public/og-image.png');

const FRAME_X = 815;
const FRAME_Y = 92;
const FRAME_W = 290;
const AVATAR_H = 330;
const CAPTION_H = 50;
const FRAME_H = AVATAR_H + CAPTION_H;

const techPills = [
  { label: 'GO', bg: '#CCFF00', fg: '#000000', w: 68 },
  { label: 'NEXT.JS', bg: '#000000', fg: '#FFFFFF', w: 112 },
  { label: 'REACT', bg: '#FFFFFF', fg: '#000000', w: 96 },
  { label: 'GCP', bg: '#FFFFFF', fg: '#000000', w: 76 },
];

let pillX = 56;
const pillsSvg = techPills
  .map((pill) => {
    const x = pillX;
    pillX += pill.w + 12;
    return `
      <rect x="${x + 3}" y="527" width="${pill.w}" height="38" fill="#000000" />
      <rect x="${x}" y="524" width="${pill.w}" height="38" fill="${pill.bg}" stroke="#000000" stroke-width="3" />
      <text x="${x + pill.w / 2}" y="549" text-anchor="middle" font-family="Arial Black, Impact, Segoe UI, sans-serif" font-size="15" font-weight="900" fill="${pill.fg}" letter-spacing="1">${pill.label}</text>
    `;
  })
  .join('');

const baseSvg = `
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="dotGrid" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="2" fill="#FFFFFF" fill-opacity="0.18" />
    </pattern>
  </defs>

  <!-- Left Panel -->
  <rect x="0" y="0" width="720" height="${HEIGHT}" fill="#F5F0E8" />

  <!-- Right Panel -->
  <rect x="720" y="0" width="480" height="${HEIGHT}" fill="#2B5CE6" />
  <rect x="720" y="0" width="480" height="${HEIGHT}" fill="url(#dotGrid)" />

  <!-- Top Neon Bar & Center Divider -->
  <rect x="0" y="0" width="${WIDTH}" height="8" fill="#CCFF00" />
  <rect x="717" y="0" width="6" height="${HEIGHT}" fill="#000000" />

  <!-- Top Badge Pill -->
  <rect x="60" y="58" width="326" height="40" fill="#000000" />
  <rect x="56" y="54" width="326" height="40" fill="#2B5CE6" stroke="#000000" stroke-width="3" />
  <text x="219" y="80" text-anchor="middle" font-family="Arial Black, Impact, Segoe UI, sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" letter-spacing="2">I BUILD SYSTEMS THAT SCALE</text>

  <!-- Stacked Headline -->
  <text x="56" y="188" font-family="Arial Black, Impact, Segoe UI, sans-serif" font-size="74" font-weight="900" fill="#111827" letter-spacing="-2">FULLSTACK</text>
  <text x="56" y="268" font-family="Arial Black, Impact, Segoe UI, sans-serif" font-size="74" font-weight="900" fill="#2B5CE6" letter-spacing="-2">SOFTWARE</text>
  <text x="56" y="348" font-family="Arial Black, Impact, Segoe UI, sans-serif" font-size="74" font-weight="900" fill="#FF4D00" letter-spacing="-2">ENGINEER.</text>

  <!-- Subtitle with left accent bar -->
  <rect x="56" y="392" width="6" height="58" fill="#2B5CE6" />
  <text x="76" y="416" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#111827">Ari Awaludin — Fullstack Software Engineer</text>
  <text x="76" y="445" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="600" fill="#374151">End-to-End Web Apps &amp; Scalable Backends</text>

  <!-- Tech Stack Pills -->
  ${pillsSvg}

  <!-- Domain label -->
  <text x="676" y="549" text-anchor="end" font-family="Consolas, Courier New, monospace" font-size="16" font-weight="700" fill="#111827" letter-spacing="1">ariawaludin.my.id</text>

  <!-- Right Panel Geometric Accents -->
  <g transform="translate(1105 74) rotate(14)">
    <rect x="-22" y="-22" width="44" height="44" rx="8" fill="none" stroke="#CCFF00" stroke-width="4" />
  </g>
  <circle cx="1126" cy="542" r="16" fill="#FF4D00" />
  <g transform="translate(1134 330) rotate(45)">
    <rect x="-12" y="-12" width="24" height="24" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="4" />
  </g>

  <!-- Portrait Card Hard Shadow & White Backing -->
  <rect x="${FRAME_X + 10}" y="${FRAME_Y + 10}" width="${FRAME_W}" height="${FRAME_H}" fill="#000000" />
  <rect x="${FRAME_X}" y="${FRAME_Y}" width="${FRAME_W}" height="${FRAME_H}" fill="#FFFFFF" />
</svg>
`;

const foregroundSvg = `
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <!-- Caption strip at bottom of portrait -->
  <rect x="${FRAME_X}" y="${FRAME_Y + AVATAR_H}" width="${FRAME_W}" height="${CAPTION_H}" fill="#000000" />
  <text x="${FRAME_X + FRAME_W / 2}" y="${FRAME_Y + AVATAR_H + 31}" text-anchor="middle" font-family="Arial Black, Impact, Segoe UI, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF" letter-spacing="2">ARI AWALUDIN · SERANG ID</text>

  <!-- Portrait outer 6px black border -->
  <rect x="${FRAME_X + 3}" y="${FRAME_Y + 3}" width="${FRAME_W - 6}" height="${FRAME_H - 6}" fill="none" stroke="#000000" stroke-width="6" />

  <!-- OPEN TO WORK pill -->
  <g transform="translate(758 515) rotate(-2)">
    <rect x="4" y="4" width="188" height="40" fill="#000000" />
    <rect x="0" y="0" width="188" height="40" fill="#CCFF00" stroke="#000000" stroke-width="3" />
    <text x="94" y="26" text-anchor="middle" font-family="Arial Black, Impact, Segoe UI, sans-serif" font-size="14" font-weight="900" fill="#000000" letter-spacing="2">OPEN TO WORK ✓</text>
  </g>
</svg>
`;

if (!fs.existsSync(AVATAR_SRC)) {
  throw new Error(`Avatar source not found: ${AVATAR_SRC}`);
}

const avatarBuf = await sharp(AVATAR_SRC)
  .resize(FRAME_W, AVATAR_H, { fit: 'cover', position: 'top' })
  .toBuffer();

await sharp(Buffer.from(baseSvg))
  .composite([
    { input: avatarBuf, left: FRAME_X, top: FRAME_Y },
    { input: Buffer.from(foregroundSvg), left: 0, top: 0 },
  ])
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(OUT_PATH);

const stat = fs.statSync(OUT_PATH);
const meta = await sharp(OUT_PATH).metadata();
console.log(
  `Generated public/og-image.png (${meta.width}x${meta.height}, ${(stat.size / 1024).toFixed(1)} KB)`
);
