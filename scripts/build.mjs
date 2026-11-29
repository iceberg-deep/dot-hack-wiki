import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { articles, categories, featured, news, releaseTimeline, storyTimeline } from '../content/index.mjs';
import { sources } from '../content/sources.mjs';

const projectDir = fileURLToPath(new URL('../', import.meta.url));
const outputDir = join(projectDir, 'dist');
const repository = 'https://github.com/iceberg-deep/dot-hack-wiki';
const siteBase = (process.env.SITE_BASE ?? '').replace(/\/$/, '');
const bySlug = new Map(articles.map(article => [article.slug, article]));
const byCategory = new Map(categories.map(category => [category.slug, category]));
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

const escape = (value = '') => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const paragraphs = values => values.map(value => `<p>${escape(value)}</p>`).join('');
const pathTo = slug => `article/${slug}/`;
const categoryPath = slug => `browse/${slug}/`;
const icon = name => `<span class="icon icon--${name}" aria-hidden="true"></span>`;

function articleLink(slug, url, label = bySlug.get(slug)?.title) {
  return `<a href="${url(pathTo(slug))}">${escape(label)}</a>`;
}

function layout({ title, description, content, depth = 0, active = '', absolute = false }) {
  const prefix = absolute ? `${siteBase}/` : '../'.repeat(depth) || './';
  const url = (route = '') => prefix + route;
  const navigation = [['', 'Home'], ['browse/', 'Browse'], ['timeline/', 'Timeline'], ['news/', 'News']];
  const nav = navigation.map(([href, label]) => {
    const current = href === active ? ' aria-current="page"' : '';
    return `<a href="${url(href)}"${current}>${label}</a>`;
  }).join('');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0a1110">
  <title>${escape(title ? title + ' | .hack Archive' : '.hack Archive') }</title>
  <meta name="description" content="${escape(description)}">
  <link rel="icon" href="${url('assets/favicon.png')}" type="image/png">
  <link rel="stylesheet" href="${url('assets/style.css')}">
  <script src="${url('assets/app.js')}" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a href="${url()}" class="brand" aria-label=".hack Archive home"><span class="brand-mark" aria-hidden="true">//</span><span>.hack <strong>Archive</strong></span></a>
      <nav aria-label="Main navigation">${nav}</nav>
      <div class="header-tools">
        <a class="header-search" href="${url('search/')}" aria-label="Search the archive"${active === 'search/' ? ' aria-current="page"' : ''}>${icon('search')}</a>
        <button class="spoiler-button" type="button" data-spoiler-toggle aria-pressed="false" title="Show or hide story spoilers across articles" hidden>${icon('eye')}<span data-spoiler-label>Spoilers off</span></button>
      </div>
    </div>
  </header>
  <main id="main" class="shell main-content">${content(url)}</main>
  <footer class="site-footer">
    <div class="shell footer-inner">
      <div class="footer-brand"><a href="${url()}">.hack Archive</a><p>An independent fan wiki for the .hack series.</p></div>
      <nav aria-label="Footer navigation">
        <a href="${url('browse/')}">All articles</a>
        <a href="${url('about/')}">Contribute</a>
        <a href="${repository}">GitHub</a>
      </nav>
    </div>
  </footer>
</body>
</html>`;
}

function breadcrumb(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${items.map(([title, href]) => (
    `<li>${href ? `<a href="${href}">${escape(title)}</a>` : `<span aria-current="page">${escape(title)}</span>`}</li>`
  )).join('')}</ol></nav>`;
}

function sourceLink(key) {
  const [label, url, type, maySpoil] = sources[key];
  return `<a href="${escape(url)}">${escape(label)}</a><span class="source-type">${escape(type)}${maySpoil ? ' · May contain spoilers' : ''}</span>`;
}

function articleCard(article, url) {
  return `<li><a class="article-card" href="${url(pathTo(article.slug))}">
    <div class="article-card-type">${escape(article.type)} <span>·</span> ${escape(article.era)}</div>
    <h3>${escape(article.title)}</h3><p>${escape(article.summary)}</p>
  </a></li>`;
}

function newsItem(item, url, compact = false) {
  const date = dateFormat.format(new Date(`${item.date}T00:00:00Z`));
  const detail = compact ? '' : `<div class="news-source">${sourceLink(item.source)}</div>`;
  return `<li class="news-item">
    <time datetime="${item.date}">${date}</time>
    <h3>${articleLink(item.article, url, item.title)}</h3>
    <p>${escape(item.text)}</p>${detail}
  </li>`;
}

function searchForm(url, page = false) {
  return `<form class="search-form${page ? ' search-form--page' : ''}" action="${url('search/')}" method="get">
    <div class="search-field">${icon('search')}
      <label class="visually-hidden" for="archive-search">Search articles</label>
      <input id="archive-search" data-search-input name="q" type="search" placeholder="Search titles, characters, and lore" autocomplete="off">
      ${page ? '' : '<kbd class="search-shortcut" aria-hidden="true">/</kbd>'}
    </div>
    <button class="button" type="submit">Search</button>
  </form>`;
}

function home(url) {
  const categoryCards = categories.map(category => {
    const count = articles.filter(article => article.category === category.slug).length;
    return `<li><a class="category-card category--${category.slug}" href="${url(categoryPath(category.slug))}">
      <span class="category-icon">${icon(category.icon)}</span>
      <h3>${escape(category.title)}</h3>
      <p>${escape(category.description)}</p>
      <span class="category-count">${count} articles</span>
    </a></li>`;
  }).join('');
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-inner">
      <p class="eyebrow hero-kicker">The .hack fan wiki</p>
      <h1 id="hero-title">Log in to<br><span>The World.</span></h1>
      <p class="hero-description">Explore the games, characters, and stories of .hack. <span>Story spoilers are hidden by default.</span></p>
      ${searchForm(url)}
      <a class="hero-start" href="${url(pathTo('starting-guide'))}">New to .hack? Start here</a>
    </div>
  </section>
  <section class="home-section home-categories" aria-labelledby="category-title">
    <div class="section-heading">
      <h2 id="category-title">Explore the archive</h2>
      <a href="${url('browse/')}">Browse all ${articles.length} articles</a>
    </div>
    <ul class="category-grid list-none">${categoryCards}</ul>
  </section>
  <div class="home-columns">
    <section class="home-section" aria-labelledby="featured-title">
      <div class="section-heading"><h2 id="featured-title">Featured articles</h2></div>
      <ul class="article-grid article-grid--featured list-none">${featured.map(slug => articleCard(bySlug.get(slug), url)).join('')}</ul>
    </section>
    <section class="home-section" aria-labelledby="news-title">
      <div class="section-heading"><h2 id="news-title">Franchise news</h2><a href="${url('news/')}">News archive</a></div>
      <ul class="news-panel list-none">${news.slice(0, 2).map(item => newsItem(item, url, true)).join('')}</ul>
    </section>
  </div>`;
}

function categoryNav(url, selected = '') {
  const links = [['', 'All articles'], ...categories.map(({ slug, title }) => [slug, title])];
  return `<nav class="category-nav" aria-label="Article categories">${links.map(([slug, title]) => (
    `<a class="chip" ${slug === selected ? 'aria-current="page"' : ''} href="${url(slug ? categoryPath(slug) : 'browse/')}">${escape(title)}</a>`
  )).join('')}</nav>`;
}

const cardList = (entries, url) => `<ul class="article-grid list-none">${entries.map(article => articleCard(article, url)).join('')}</ul>`;
const alpha = entries => [...entries].sort((a, b) => a.title.localeCompare(b.title, 'en', { ignorePunctuation: true, numeric: true }));

function browse(url, slug = '') {
  const category = byCategory.get(slug);
  const title = category?.title ?? 'Browse the archive';
  const description = category?.description ?? 'Find articles by category, from the original PlayStation 2 games to the most recent projects.';
  const trail = [['Home', url()], ...(category ? [['Browse', url('browse/')]] : []), [title, '']];
  const content = category
    ? `<h2 class="visually-hidden">Articles in ${escape(title)}</h2>${cardList(alpha(articles.filter(article => article.category === slug)), url)}`
    : categories.map(group => `<section class="browse-group">
        <div class="section-heading"><h2>${group.title}</h2><a href="${url(categoryPath(group.slug))}">View category</a></div>
        ${cardList(alpha(articles.filter(article => article.category === group.slug)), url)}
      </section>`).join('');
  return `${breadcrumb(trail)}
    <header class="page-heading"><h1>${escape(title)}</h1><p>${escape(description)}</p></header>
    ${categoryNav(url, slug)}${content}`;
}

function articlePage(article, url) {
  const category = byCategory.get(article.category);
  const trail = [['Home', url()], ['Browse', url('browse/')], [category.title, url(categoryPath(category.slug))], [article.title, '']];
  const file = ['characters', 'lore'].includes(article.category) ? 'world' : article.category;
  const spoiler = article.spoiler
    ? `<details class="spoiler-panel" data-spoiler id="story-notes">
        <summary>${icon('eye')}<span><strong>Story spoilers</strong><small>${escape(article.spoiler.warning)}</small></span></summary>
        <div class="spoiler-content">${paragraphs(article.spoiler.paragraphs)}</div>
      </details>`
    : '';
  const related = article.related.map(slug => `<li>${articleLink(slug, url)}</li>`).join('');
  const sections = article.sections.map((section, index) => `<section class="article-section" id="section-${index + 1}">
    <h2>${escape(section.heading)}</h2>${paragraphs(section.paragraphs)}
  </section>`).join('');
  const sectionLinks = article.sections.map((section, index) => `<li><a href="#section-${index + 1}">${escape(section.heading)}</a></li>`).join('');
  return `${breadcrumb(trail)}
  <article class="wiki-article">
    <header class="page-heading article-heading">
      <p class="eyebrow">${escape(category.title)} <span>·</span> ${escape(article.era)}</p>
      <h1>${escape(article.title)}</h1>
      <p>${escape(article.summary)}</p>
    </header>
    <div class="article-layout">
      <aside class="article-sidebar" aria-label="Article information">
        <section class="info-panel">
          <h2>At a glance</h2>
          <dl>${article.facts.map(([term, value]) => `<div><dt>${escape(term)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
        </section>
        <nav class="info-panel toc" aria-label="On this page">
          <h2>On this page</h2>
          <ul class="list-none">${sectionLinks}${spoiler ? '<li><a href="#story-notes">Story spoilers</a></li>' : ''}<li><a href="#references">Sources</a></li></ul>
        </nav>
      </aside>
      <div class="article-body">
        ${sections}${spoiler}
        <section class="article-section" id="references">
          <h2>Sources</h2>
          <ul class="source-list list-none">${article.sources.map(key => `<li>${sourceLink(key)}</li>`).join('')}</ul>
        </section>
        <section class="article-section related">
          <h2>Related articles</h2>
          <ul class="list-none">${related}</ul>
        </section>
        <a class="edit-link" href="${repository}/edit/main/content/${file}.mjs">Edit on GitHub</a>
      </div>
    </div>
  </article>`;
}

function timeline(url) {
  const entries = items => items.map(([year, title, description, links, source]) => `<li class="timeline-item">
    <div class="timeline-year">${year}</div>
    <div class="timeline-content">
      <h3>${escape(title)}</h3>
      <p>${escape(description)}</p>
      <ul class="list-none timeline-links">${links.map(slug => `<li>${articleLink(slug, url)}</li>`).join('')}</ul>
      <div class="timeline-source">${sourceLink(source)}</div>
    </div>
  </li>`).join('');
  return `${breadcrumb([['Home', url()], ['Timeline', '']])}
    <header class="page-heading"><h1>Series timeline</h1><p>Follow when the games and anime came out, or when their stories take place.</p></header>
    <nav class="category-nav" aria-label="Timeline sections"><a class="chip" href="#releases">Release history</a><a class="chip" href="#story">In-universe dates</a></nav>
    <section class="timeline-section" id="releases">
      <h2>Release history</h2><p>Selected milestones, starting with the original Japanese releases.</p>
      <ol class="timeline list-none">${entries(releaseTimeline)}</ol>
    </section>
    <section class="timeline-section" id="story">
      <h2>In-universe dates</h2><p>The years in which the main early stories take place.</p>
      <ol class="timeline list-none">${entries(storyTimeline)}</ol>
    </section>`;
}

function newsPage(url) {
  return `${breadcrumb([['Home', url()], ['News', '']])}
    <header class="page-heading"><h1>Franchise news</h1><p>Selected announcements and release milestones from the people who make .hack.</p></header>
    <ul class="news-panel news-panel--wide list-none">${news.map(item => newsItem(item, url)).join('')}</ul>`;
}

function searchPage(url) {
  return `${breadcrumb([['Home', url()], ['Search', '']])}
    <header class="page-heading"><h1>Search the archive</h1><p>Find a title, character, or term from The World.</p></header>
    ${searchForm(url, true)}
    <div class="search-controls" data-search-controls hidden>
      <label for="search-category">Category</label>
      <select id="search-category" data-search-category><option value="">All categories</option>
        ${categories.map(category => `<option value="${category.slug}">${escape(category.title)}</option>`).join('')}
      </select>
    </div>
    <section aria-labelledby="search-results-title" data-search-results data-index-url="${url('assets/search-index.json')}" data-article-base="${url('article/')}">
      <h2 class="visually-hidden" id="search-results-title">Search results</h2>
      <p class="search-status" data-search-status role="status"></p>
      <ul class="article-grid list-none" data-search-list></ul>
      <p data-search-browse hidden><a href="${url('browse/')}">Browse all articles</a></p>
    </section>
    <noscript><p>Enable JavaScript to search or <a href="${url('browse/')}">browse all articles</a>.</p></noscript>`;
}

function about(url) {
  return `${breadcrumb([['Home', url()], ['Contribute', '']])}
    <header class="page-heading"><h1>About the archive</h1><p>A fan-maintained reference for the .hack games and the stories they share with other media.</p></header>
    <div class="article-body prose">
      <section class="article-section"><h2>How to contribute</h2>
        <p>Use Edit on GitHub at the bottom of an article to propose a correction. You can also open an issue to request an article, point out a broken link, or flag a spoiler.</p>
        <ul class="about-links">
          <li><a href="${repository}">View the source repository</a></li>
          <li><a href="${repository}/issues/new">Open an issue</a></li>
        </ul>
      </section>
      <section class="article-section"><h2>Spoilers and sources</h2>
        <p>Keep the introduction, headings, and search terms safe to read before playing. Put later events behind a spoiler panel and specify the earliest point at which someone should read it.</p>
        <p>Prefer a publisher page, official game material, or the work itself. Label player guides and fan interpretations and mark sources that contain plot details.</p>
      </section>
      <section class="article-section"><h2>Credits</h2>
        <p>.hack and related names belong to their respective rights holders. The archive uses original summaries and artwork made for this site.</p>
      </section>
    </div>`;
}

function missing(url) {
  return `<header class="page-heading missing-page">
    <p class="eyebrow">404</p><h1>Page not found</h1><p>Search the archive or return to the home page.</p>
    ${searchForm(url)}
    <a class="hero-start" href="${url()}">Return to home</a>
  </header>`;
}

function validateContent() {
  if (bySlug.size !== articles.length) throw new Error('Duplicate article slug');
  for (const article of articles) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) throw new Error(`Invalid slug: ${article.slug}`);
    if (!byCategory.has(article.category)) throw new Error(`Unknown category on ${article.slug}`);
    if (!article.sections.length || !article.sources.length) throw new Error(`Missing content on ${article.slug}`);
    for (const related of article.related) {
      if (!bySlug.has(related)) throw new Error(`Unknown related article: ${article.slug} → ${related}`);
    }
    for (const ref of article.sources) {
      if (!Object.hasOwn(sources, ref)) throw new Error(`Unknown source: ${article.slug} → ${ref}`);
    }
  }
  for (const slug of featured) {
    if (!bySlug.has(slug)) throw new Error(`Unknown featured article: ${slug}`);
  }
}

async function writePage(file, options) {
  const filename = join(outputDir, file);
  await mkdir(dirname(filename), { recursive: true });
  await writeFile(filename, layout(options));
}

validateContent();
await mkdir(outputDir, { recursive: true });
await cp(join(projectDir, 'public'), outputDir, { recursive: true, force: true });
await writeFile(join(outputDir, '.nojekyll'), '');

// Only include reader-safe fields here. Story notes stay out of client-side search.
const index = articles.map(({ slug, title, category, era, type, summary, aliases }) => ({
  slug, title, category, era, type, summary, aliases,
}));
await writeFile(join(outputDir, 'assets', 'search-index.json'), JSON.stringify(index));

await Promise.all([
  writePage('index.html', { description: 'A fan wiki covering .hack games, characters, stories, and play guides.', content: home }),
  writePage('browse/index.html', { title: 'Browse', description: 'Browse every article in the .hack Archive.', content: browse, depth: 1, active: 'browse/' }),
  writePage('timeline/index.html', { title: 'Series timeline', description: 'Selected .hack release and story dates.', content: timeline, depth: 1, active: 'timeline/' }),
  writePage('news/index.html', { title: 'Franchise news', description: 'Selected .hack announcements and release dates.', content: newsPage, depth: 1, active: 'news/' }),
  writePage('search/index.html', { title: 'Search', description: 'Search the .hack Archive.', content: searchPage, depth: 1, active: 'search/' }),
  writePage('about/index.html', { title: 'About and contributions', description: 'Help improve the .hack Archive.', content: about, depth: 1, active: 'about/' }),
  writePage('404.html', { title: 'Page not found', description: 'Find the page you were looking for in the .hack Archive.', content: missing, absolute: true, active: '404' }),
  ...categories.map(category => writePage(`${categoryPath(category.slug)}index.html`, {
    title: category.title, description: category.description, depth: 2, active: 'browse/', content: url => browse(url, category.slug),
  })),
  ...articles.map(article => writePage(`${pathTo(article.slug)}index.html`, {
    title: article.title, description: article.summary, depth: 2, active: 'browse/', content: url => articlePage(article, url),
  })),
]);

// A build marker makes it easy to verify the exact version that a host served.
let revision = 'local';
try {
  const gitHead = await readFile(join(projectDir, '.git', 'HEAD'), 'utf8');
  if (!gitHead.startsWith('ref:')) revision = gitHead.trim();
  else revision = (await readFile(join(projectDir, '.git', gitHead.slice(5).trim()), 'utf8')).trim();
} catch {}
await writeFile(join(outputDir, 'version.json'), JSON.stringify({
  revision: process.env.GITHUB_SHA ?? process.env.CF_PAGES_COMMIT_SHA ?? revision,
  articles: articles.length,
}));
console.log(`Built ${articles.length} articles and ${categories.length} categories in dist/.`);
