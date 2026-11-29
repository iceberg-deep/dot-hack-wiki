import { readdir, readFile, stat } from 'node:fs/promises';
import { articles } from '../content/index.mjs';

const dist = new URL('../dist/', import.meta.url);
const origin = 'https://wiki-check.invalid';
const base = (process.env.SITE_BASE ?? '').replace(/\/$/, '') + '/';
const failures = [];

async function listPages(directory = '') {
  const items = await readdir(new URL(directory, dist), { withFileTypes: true });
  const pages = [];
  for (const item of items) {
    if (item.isDirectory()) pages.push(...await listPages(`${directory}${item.name}/`));
    else if (item.name.endsWith('.html')) pages.push(directory + item.name);
  }
  return pages;
}

const pages = await listPages();
for (const page of pages) {
  const output = await readFile(new URL(page, dist), 'utf8');
  const pageUrl = new URL(base + page.replace(/index\.html$/, ''), origin);
  if ((output.match(/<h1(?:\s|>)/g) ?? []).length !== 1) failures.push(`${page} must have one main heading`);
  if (/<details[^>]+\bdata-spoiler[^>]+\bopen(?:\s|>)/.test(output)) failures.push(`${page} exposes a spoiler panel by default`);
  for (const [, href] of output.matchAll(/\b(?:href|src|action|data-index-url)="([^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'), pageUrl);
    if (url.origin !== origin) continue;
    if (!url.pathname.startsWith(base)) {
      failures.push(`${page} links outside the site: ${href}`);
      continue;
    }
    let relative = url.pathname.slice(base.length);
    if (!relative || relative.endsWith('/')) relative += 'index.html';
    try {
      const destination = new URL(relative, dist);
      if (!(await stat(destination)).isFile()) throw new Error('Not a file');
      if (url.hash && relative.endsWith('.html')) {
        const target = relative === page ? output : await readFile(destination, 'utf8');
        if (!target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) throw new Error('Missing anchor');
      }
    } catch {
      failures.push(`${page} has a broken link: ${href}`);
    }
  }
}

const index = JSON.parse(await readFile(new URL('assets/search-index.json', dist), 'utf8'));
if (index.length !== articles.length) failures.push('Search index is missing articles');
for (const record of index) {
  const allowedFields = ['slug', 'title', 'category', 'era', 'type', 'summary', 'aliases', 'franchise', 'franchiseName'];
  if (Object.keys(record).some(key => !allowedFields.includes(key))) failures.push(`Unsafe search fields on ${record.slug}`);
}
const css = await readFile(new URL('assets/style.css', dist), 'utf8');
for (const [, asset] of css.matchAll(/url\("([^"]+)"\)/g)) {
  try {
    if (!(await stat(new URL('assets/' + asset, dist))).isFile()) throw new Error('Not a file');
  } catch {
    failures.push(`Stylesheet asset is missing: ${asset}`);
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${pages.length} pages, internal links, and spoiler-safe search fields.`);
}
