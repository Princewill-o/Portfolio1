import {existsSync, readFileSync, statSync} from 'node:fs';

function requireFile(file) {
  if (!existsSync(file) || !statSync(file).size) throw Error('Missing deployment file: ' + file);
}

const entryFiles = [
  'dist/creations/index.html',
  'dist/creations/app-icon.jpg',
  'dist/creations/app-store-badge.svg',
  'dist/quickinterview.html',
  'dist/quickinterview.css',
  'dist/quickinterview-launcher.css',
  'dist/assets/quickinterview.svg',
  'dist/assets/quickinterview-illustration.svg',
  'dist/index.html',
  'dist/assets/office/day.webp',
  'dist/assets/office/night.webp',
  'dist/assets/ai-store.svg',
  'dist/work-launcher.css',
  'dist/store/index.html',
  'dist/store/items.js',
  'dist/store/store.js',
  'dist/store/store.css',
  'dist/prwl/index.html',
  'dist/prwl/prwl-code.zip',
  ...Array.from({length: 20}, (_, i) => String(i + 1).padStart(2, '0')).flatMap(n => [`dist/prwl/videos/PRWL-E${n}.mp4`, `dist/prwl/posters/e${n}.jpg`]),
  'dist/design/index.html',
  'dist/design/studio.css',
  'dist/design/studio.js',
  'dist/design/icons.css',
  'dist/design/icons.svg',
  'dist/design/examples/index.html',
  'dist/design/examples/examples.css',
  'dist/design/examples/examples.js',
  'dist/assets/prwl-design-anime.webp',
  'dist/assets/prwl-design-poster.jpg',
  'dist/assets/videos/prwl-design-reel.mp4',
  'dist/mobile-shell.js',
  'dist/mobile-shell.css',
  'dist/mobile-games.css',
  'dist/robots.txt',
  'dist/sitemap.xml',
  'dist/games.html',
  'dist/notes-app.js',
  'dist/play/pacman/index.html',
  'dist/play/minecraft/index.html',
  'dist/play/super-mario-65/index.html',
  'api/chat/[...path].js',
];
entryFiles.forEach(requireFile);

const examplesDir = 'dist/design/examples/';
const studio = readFileSync('dist/design/index.html', 'utf8');
const gallery = readFileSync(examplesDir + 'index.html', 'utf8');
const conceptPaths = new Set([...studio.matchAll(/src="(\/design\/concepts\/[^"]+\.webp)"/g)].map(match => match[1]));
for (const path of conceptPaths) requireFile('dist' + path);

const studioLinks = new Set([...studio.matchAll(/href="\/design\/examples\/([a-z0-9-]+\.html)"/g)].map(match => match[1]));
const galleryLinks = new Set([...gallery.matchAll(/href="([a-z0-9-]+\.html)"/g)].map(match => match[1]));
for (const file of studioLinks) {
  if (!galleryLinks.has(file)) throw Error('Missing gallery link for: ' + file);
}
for (const file of galleryLinks) {
  requireFile(examplesDir + file);
  const example = readFileSync(examplesDir + file, 'utf8');
  for (const [, artwork] of example.matchAll(/src="(art\/[^"]+)"/g)) requireFile(examplesDir + artwork);
  for (const [, stylesheet] of example.matchAll(/href="(\/design\/examples\/[^"]+\.css)"/g)) requireFile('dist' + stylesheet);
}

console.log('Portfolio, design examples, game entry points and chat availability endpoint ready.');
