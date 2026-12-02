import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = 'https://bali-floatingleaf.com/wp-content/uploads/';
const assets = {
  aerial: '2024/06/DJI_20240610113226_0352_D-copy.webp',
  yogaShala: '2024/06/EOSR1341.webp',
  pool: '2024/06/Raw-Photo-1-1.webp',
  aerialYoga: '2024/08/3-AUGUST-2024-8-1.webp',
  poolGarden: '2024/08/3-AUGUST-2024-2.webp',
  dining: '2024/06/EOSR1471-copy.webp',
  building: '2024/06/EOSR1517-scaled.webp',
  sound: '2024/12/sound-healing.webp',
  melukat: '2024/10/balinese-priest.jpg',
  communityYoga: '2024/06/EOSR1329-scaled.webp',
  room: '2024/08/3-AUGUST-2024-49.webp',
  resortAerial: '2024/06/DJI_20240610113510_0356_D-copy-scaled.webp',
  crew: '2024/08/Fler-Crew.jpg',
  journalBali: '2026/11/Campaign-Nov-4-1024x683.webp',
  journalPrivate: '2026/08/how-many-people-do-you-need-in-your-audience-to-fill-a-retreat-image-9-768x1024.webp',
};

await fs.mkdir('.source-assets', { recursive: true });
await fs.mkdir('public/images', { recursive: true });
await fs.mkdir('public/media', { recursive: true });
await fs.mkdir('src/data', { recursive: true });

async function download(url, destination) {
  try {
    await fs.access(destination);
    return;
  } catch {}
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(destination, buffer);
  console.log(`Downloaded ${path.basename(destination)} ${(buffer.length / 1024).toFixed(0)} KB`);
}

const manifest = {};
for (const [name, source] of Object.entries(assets)) {
  const extension = path.extname(source);
  const original = `.source-assets/${name}${extension}`;
  await download(root + source, original);
  const image = sharp(original, { failOn: 'error' });
  const metadata = await image.metadata();
  const widths = name === 'aerial' || name === 'building' || name === 'resortAerial' ? [640, 1280, 1920] : [640, 1280];
  const variants = [];
  for (const requested of widths) {
    const width = Math.min(requested, metadata.width);
    if (variants.some(v => v.width === width)) continue;
    const destination = `public/images/${name}-${requested}.webp`;
    await image.clone().resize({ width, withoutEnlargement: true }).webp({ quality: requested >= 1920 ? 80 : 78, effort: 5 }).toFile(destination);
    variants.push({ src: `/${destination.replace('public/', '')}`, width });
  }
  const crops = {};
  if (['aerialYoga', 'resortAerial', 'poolGarden', 'yogaShala', 'room', 'dining', 'spa', 'melukat', 'sound', 'communityYoga', 'pool', 'crew', 'building'].includes(name)) {
    const destination = `public/images/${name}-portrait.webp`;
    await image.clone().resize(800, 1200, { fit: 'cover', position: name === 'aerialYoga' ? 'right' : 'attention' }).webp({ quality: 80, effort: 5 }).toFile(destination);
    crops.portrait = { src: `/${destination.replace('public/', '')}`, srcSet: `/${destination.replace('public/', '')} 800w`, width: 800, height: 1200 };
  }
  if (['communityYoga', 'dining', 'melukat', 'sound'].includes(name)) {
    const destination = `public/images/${name}-square.webp`;
    await image.clone().resize(800, 800, { fit: 'cover', position: 'attention' }).webp({ quality: 80, effort: 5 }).toFile(destination);
    crops.square = { src: `/${destination.replace('public/', '')}`, srcSet: `/${destination.replace('public/', '')} 800w`, width: 800, height: 800 };
  }
  manifest[name] = {
    alt: '',
    width: metadata.width,
    height: metadata.height,
    src: variants.at(-1).src,
    srcSet: variants.map(v => `${v.src} ${v.width}w`).join(', '),
    crops,
  };
}

await download(root + '2024/06/logoooo-3-1.webp', 'public/images/floating-leaf-logo.webp');
await download(root + '2024/12/header1.webm', 'public/media/floating-leaf-hero.webm');
await fs.writeFile('src/data/assets.json', JSON.stringify(manifest, null, 2));
const files = await fs.readdir('public/images');
let bytes = 0;
for (const file of files) bytes += (await fs.stat(`public/images/${file}`)).size;
console.log(`Optimized ${Object.keys(assets).length} original images into ${files.length - 1} responsive files: ${(bytes / 1048576).toFixed(2)} MB including logo.`);
