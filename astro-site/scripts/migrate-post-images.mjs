import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const contentDir = fileURLToPath(new URL('../src/content/posts', import.meta.url));
const assetDir = fileURLToPath(new URL('../public/posts/assets', import.meta.url));
const extensions = { 'image/avif': 'avif', 'image/gif': 'gif', 'image/jpeg': 'jpeg', 'image/png': 'png', 'image/webp': 'webp' };
const downloads = new Map();
const filenames = await readdir(contentDir);

for (const filename of filenames.filter((name) => name.endsWith('.md'))) {
  const path = join(contentDir, filename);
  const markdown = await readFile(path, 'utf8');
  for (const url of new Set(markdown.match(/https?:\/\/miro\.medium\.com\/[^\s)"<>]+/g) ?? [])) {
    if (!downloads.has(url)) {
      const key = basename(filename, '.md');
      const hash = createHash('sha256').update(url).digest('hex').slice(0, 10);
      downloads.set(url, { key, hash });
    }
  }
}

if (downloads.size === 0) {
  console.log('No remote Medium images left to migrate.');
  process.exit(0);
}
await mkdir(assetDir, { recursive: true });
let totalBytes = 0;

for (const [url, item] of downloads) {
  console.log(`Fetching ${url}`);
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const mime = response.headers.get('content-type')?.split(';')[0].toLowerCase() ?? '';
  const extension = extensions[mime] ?? extname(new URL(url).pathname).slice(1);
  if (!extension || !mime.startsWith('image/')) throw new Error(`${url}: unexpected content type ${mime}`);
  const publicPath = `/posts/assets/${item.key}-${item.hash}.${extension}`;
  const data = Buffer.from(await response.arrayBuffer());
  await writeFile(join(assetDir, basename(publicPath)), data);
  totalBytes += data.length;
  item.publicPath = publicPath;
}

for (const filename of filenames.filter((name) => name.endsWith('.md'))) {
  const path = join(contentDir, filename);
  let markdown = await readFile(path, 'utf8');
  for (const [url, item] of downloads) {
    if (!item.publicPath) throw new Error(`No output URL for ${url}`);
    markdown = markdown.split(url).join(item.publicPath);
  }
  await writeFile(path, markdown);
}

console.log(`Migrated ${downloads.size} images (${Math.round(totalBytes / 1024)} KiB) to ${assetDir}.`);
