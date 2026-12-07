import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const targets = [
  { src: 'public/images/profile/avatar.jpeg', dest: 'public/images/profile/avatar.webp', width: 640, quality: 82 },
  { src: 'public/projects/labshare.png', dest: 'public/projects/labshare.webp', width: 1200, quality: 80 },
  { src: 'public/projects/labshare-catalog.jpg', dest: 'public/projects/labshare-catalog.webp', width: 1200, quality: 80 },
  { src: 'public/projects/labshare-dashboard.jpg', dest: 'public/projects/labshare-dashboard.webp', width: 1200, quality: 80 },
  { src: 'public/projects/fpc.png', dest: 'public/projects/fpc.webp', width: 1200, quality: 80 },
  { src: 'public/projects/fpc-careers.jpg', dest: 'public/projects/fpc-careers.webp', width: 1200, quality: 80 },
  { src: 'public/projects/fpc-services.jpg', dest: 'public/projects/fpc-services.webp', width: 1200, quality: 80 },
  { src: 'public/certificates/gdgoc-backend-class.png', dest: 'public/certificates/gdgoc-backend-class.webp', width: 960, quality: 80 },
  { src: 'public/certificates/gdgoc-uiux-class.png', dest: 'public/certificates/gdgoc-uiux-class.webp', width: 960, quality: 80 },
  { src: 'public/certificates/gdgoc-aiml-class.jpg', dest: 'public/certificates/gdgoc-aiml-class.webp', width: 960, quality: 80 },
  { src: 'public/certificates/gdgoc-frontend-class.jpg', dest: 'public/certificates/gdgoc-frontend-class.webp', width: 960, quality: 80 },
  { src: 'public/certificates/gdgoc-member.jpg', dest: 'public/certificates/gdgoc-member.webp', width: 960, quality: 80 },
  { src: 'public/certificates/Certificate_Ari Awaludin_BFP_WC PM.webp', dest: 'public/certificates/bfp-wc-pm.webp', width: 960, quality: 80 },
  { src: 'public/certificates/pemateri.webp', dest: 'public/certificates/pemateri-opt.webp', width: 960, quality: 80 },
];

let totalBefore = 0;
let totalAfter = 0;

for (const item of targets) {
  const srcPath = path.resolve(item.src);
  const destPath = path.resolve(item.dest);

  if (!fs.existsSync(srcPath)) {
    console.log(`Skipping ${item.src} (source file not found)`);
    continue;
  }

  const beforeSize = fs.statSync(srcPath).size;
  totalBefore += beforeSize;

  await sharp(srcPath)
    .rotate()
    .resize({ width: item.width, withoutEnlargement: true })
    .webp({ quality: item.quality, effort: 5 })
    .toFile(destPath);

  const afterSize = fs.statSync(destPath).size;
  totalAfter += afterSize;
  const meta = await sharp(destPath).metadata();
  const savedPct = (((beforeSize - afterSize) / beforeSize) * 100).toFixed(1);

  console.log(
    `${item.dest.padEnd(48)} ${(beforeSize / 1024).toFixed(1).padStart(7)} KB -> ${(afterSize / 1024).toFixed(1).padStart(6)} KB (${savedPct}% saved) [${meta.width}x${meta.height}]`
  );
}

console.log(
  `\nTOTAL ACTIVE IMAGES: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024).toFixed(1)} KB`
);
