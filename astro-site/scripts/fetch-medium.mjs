import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { XMLParser } from 'fast-xml-parser';

const FEED_URL = 'https://medium.com/feed/@kunaldaskd';
const OUTPUT = fileURLToPath(new URL('../src/data/medium-posts.json', import.meta.url));
const TIMEOUT_MS = 15_000;
const MAX_EXCERPT = 280;

function text(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function plainText(html) {
  const cleaned = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:nbsp|#160);/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned.length > MAX_EXCERPT ? `${cleaned.slice(0, MAX_EXCERPT).trimEnd()}…` : cleaned;
}

function httpsUrl(value, allowedSuffix) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || !url.hostname.endsWith(allowedSuffix)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function toPost(item) {
  const title = text(item.title);
  const url = httpsUrl(text(item.link), 'medium.com');
  const published = new Date(text(item.pubDate));
  if (!title || !url || Number.isNaN(published.valueOf())) return null;

  const content = text(item.encoded) || text(item.description);
  const imageSource = content.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] ?? '';
  const image = httpsUrl(imageSource, 'medium.com');
  return {
    title,
    url,
    date: published.toISOString(),
    excerpt: plainText(content),
    ...(image ? { image } : {}),
  };
}

const previous = JSON.parse(await readFile(OUTPUT, 'utf8').catch(() => '{"posts":[]}'));
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

try {
  const response = await fetch(FEED_URL, {
    signal: controller.signal,
    redirect: 'follow',
    headers: {
      accept: 'application/rss+xml, application/xml;q=0.9, text/xml;q=0.8',
      'user-agent': 'kunaldas.net static feed importer',
    },
  });
  if (!response.ok) throw new Error(`Medium RSS returned HTTP ${response.status}`);
  const xml = await response.text();
  const parser = new XMLParser({
    ignoreAttributes: false,
    removeNSPrefix: true,
    parseTagValue: false,
    trimValues: false,
  });
  const feed = parser.parse(xml);
  const items = feed?.rss?.channel?.item ?? [];
  const normalized = Array.isArray(items) ? items : [items];
  const posts = normalized.map(toPost).filter(Boolean).slice(0, 50);
  if (posts.length === 0) throw new Error('Medium RSS contained no usable posts');

  if (JSON.stringify(previous.posts ?? []) !== JSON.stringify(posts)) {
    await writeFile(OUTPUT, `${JSON.stringify({ lastUpdated: new Date().toISOString(), posts }, null, 2)}\n`);
    console.log(`Updated ${posts.length} cached Medium posts.`);
  } else {
    console.log(`${posts.length} cached Medium posts are unchanged.`);
  }
} catch (error) {
  const cached = Array.isArray(previous.posts) ? previous.posts.length : 0;
  console.warn(`Medium RSS unavailable; keeping ${cached} cached posts. ${error.message}`);
} finally {
  clearTimeout(timeout);
}
