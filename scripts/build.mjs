import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { articles, categories, news, releaseTimeline, storyTimeline } from '../content/index.mjs';
import { franchises } from '../content/franchises.mjs';
import { sources } from '../content/sources.mjs';
import { sceneDescriptions } from '../content/article-scenes.mjs';

const projectDir = fileURLToPath(new URL('../', import.meta.url));
const publicDir = join(projectDir, 'public');
const outputDir = join(projectDir, 'dist');
const stylesheet = await versionedAsset('assets/style.css');
const siteName = 'FanOrbit';
const repository = 'https://github.com/iceberg-deep/dot-hack-wiki';
const siteBase = (process.env.SITE_BASE ?? '').replace(/\/$/, '');
const bySlug = new Map(articles.map(article => [article.slug, article]));
const byCategory = new Map(categories.map(category => [category.slug, category]));
const byFranchise = new Map(franchises.map(franchise => [franchise.slug, franchise]));
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

const escape = (value = '') => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const paragraphs = values => values.map(value => `<p>${escape(value)}</p>`).join('');
const pathTo = slug => `article/${slug}/`;
const categoryPath = slug => `browse/${slug}/`;
const seriesPath = slug => `series/${slug}/`;
const icon = name => `<span class="icon icon--${name}" aria-hidden="true"></span>`;

async function versionedAsset(path) {
  const contents = await readFile(join(publicDir, path));
  const version = createHash('sha256').update(contents).digest('hex').slice(0, 12);
  return `${path}?v=${version}`;
}

function searchPath(franchise, category) {
  const search = new URLSearchParams({ franchise });
  if (category) search.set('category', category);
  return `search/?${search}`;
}

function articleLink(slug, url, label = bySlug.get(slug)?.title) {
  return `<a href="${url(pathTo(slug))}">${escape(label)}</a>`;
}

function layout({ title, description, content, depth = 0, active = '', absolute = false }) {
  const prefix = absolute ? `${siteBase}/` : '../'.repeat(depth) || './';
  const url = (route = '') => prefix + route;
  const navigation = [['', 'Home'], ['browse/', 'Browse'], ['timeline/', 'Timelines'], ['news/', 'News']];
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
  <title>${escape(title ? title + ' | ' + siteName : siteName)}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="icon" href="${url('assets/favicon.png')}" type="image/png">
  <link rel="stylesheet" href="${url(stylesheet)}">
  <script src="${url('assets/app.js')}" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a href="${url()}" class="brand" aria-label="${siteName} home"><span class="brand-mark" aria-hidden="true">//</span><span>Fan<strong>Orbit</strong></span></a>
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
      <div class="footer-brand"><a href="${url()}">${siteName}</a><p>Independent fan wikis for anime and games.</p></div>
      <div class="footer-links">
        <nav aria-label="Franchises">${franchises.map(franchise => `<a href="${url(seriesPath(franchise.slug))}">${escape(franchise.title)}</a>`).join('')}</nav>
        <nav aria-label="Footer navigation">
          <a href="${url('browse/')}">All articles</a>
          <a href="${url('about/')}">Contribute</a>
          <a href="${repository}">GitHub</a>
        </nav>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

function breadcrumb(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${items.map(([title, href]) => (
    `<li>${href ? `<a href="${escape(href)}">${escape(title)}</a>` : `<span aria-current="page">${escape(title)}</span>`}</li>`
  )).join('')}</ol></nav>`;
}

function sourceLink(key) {
  const [label, url, type, maySpoil] = sources[key];
  return `<a href="${escape(url)}">${escape(label)}</a><span class="source-type">${escape(type)}${maySpoil ? ' · May contain spoilers' : ''}</span>`;
}

function articleCard(article, url) {
  return `<li><a class="article-card" href="${url(pathTo(article.slug))}">
    <div class="article-card-type">${escape(byFranchise.get(article.franchise).title)} <span>·</span> ${escape(article.type)}</div>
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

function searchForm(url, page = false, franchise = '', placeholder = 'Search titles, characters, and lore') {
  return `<form class="search-form${page ? ' search-form--page' : ''}" action="${url('search/')}" method="get">
    ${franchise ? `<input name="franchise" type="hidden" value="${escape(franchise)}">` : ''}
    <div class="search-field">${icon('search')}
      <label class="visually-hidden" for="archive-search">Search articles</label>
      <input id="archive-search" data-search-input name="q" type="search" placeholder="${escape(placeholder)}" autocomplete="off">
      ${page ? '' : '<kbd class="search-shortcut" aria-hidden="true">/</kbd>'}
    </div>
    <button class="button" type="submit">Search</button>
  </form>`;
}

function landingImage(slug, url) {
  const { src, small, alt } = landingArt.get(slug);
  const illustration = `<img src="${url(src)}" srcset="${url(small)} 720w, ${url(src)} 1440w"
      sizes="(max-width: 45rem) calc(100vw - 2rem), (max-width: 77rem) 55vw, 41rem"
      width="1440" height="960" alt="${escape(alt)}" fetchpriority="high" decoding="async">`;
  if (slug !== 'archive') return `<div class="landing-visual">
    ${illustration}
  </div>`;

  // Coordinates are percentages of the uncropped observatory illustration.
  const stars = [
    { slug: 'dragon-ball', x: 47.36, y: 21.59, color: '#ffd391' },
    { slug: 'gundam', x: 68.50, y: 22.87, color: '#a9eeff' },
    { slug: 'dot-hack', x: 44.76, y: 43.02, color: '#e6b1ff' },
    { slug: 'cyberpunk', x: 66.89, y: 43.42, color: '#ffb1dc' },
  ];
  const links = stars.map(star => {
    const title = escape(byFranchise.get(star.slug).title);
    return `<a class="orbit-star" href="${url(seriesPath(star.slug))}" aria-label="${title}"
          style="--star-x: ${star.x}%; --star-y: ${star.y}%; --star-light: ${star.color}">
          <span class="orbit-star-label" aria-hidden="true">${title}</span>
        </a>`;
  }).join('\n');
  return `<div class="landing-visual landing-visual--map">
    <div class="orbit-map">
      ${illustration}
      <nav class="orbit-links" aria-label="Series stars">
        ${links}
      </nav>
    </div>
  </div>`;
}

function home(url) {
  const topicLinks = categories.map(({ slug, title, icon: topicIcon }) =>
    `<li><a class="category--${slug}" href="${url(categoryPath(slug))}">${icon(topicIcon)}<span>${escape(title)}</span></a></li>`
  ).join('');
  const seriesCards = franchises.map(franchise => {
    const count = articles.filter(article => article.franchise === franchise.slug).length;
    const { small } = landingArt.get(franchise.slug);
    return `<li><a href="${url(seriesPath(franchise.slug))}" class="series-card series--${franchise.slug}">
      <div class="series-card-cover">
        <img class="series-card-art" src="${url(small)}" width="720" height="480" alt="" loading="lazy" decoding="async">
        <h3>${escape(franchise.title)}</h3>
      </div>
      <div class="series-card-copy">
        <p>${escape(franchise.description)}</p>
        <span class="category-count">${count} articles</span>
      </div>
    </a></li>`;
  }).join('');
  return `<section class="landing-hero landing-hero--archive" aria-labelledby="hero-title">
    <div class="landing-copy">
      <h1 id="hero-title">Anime &amp; game<br><span>archive</span></h1>
      <p class="landing-description">Explore Dragon Ball, Gundam, .hack, and Cyberpunk. Search the archive with spoilers hidden by default.</p>
      ${searchForm(url, false, '', 'Search FanOrbit')}
      <p class="orbit-instruction">Pick a star or <a href="#franchises">browse the series</a>.</p>
    </div>
    ${landingImage('archive', url)}
  </section>
  <nav class="home-topics" aria-label="Browse by topic">
    <ul class="list-none">${topicLinks}</ul>
  </nav>
  <section class="home-section home-franchises" id="franchises" aria-labelledby="franchises-title">
    <div class="section-heading"><h2 id="franchises-title">Choose a series</h2><a href="${url('browse/')}">Browse all ${articles.length} articles</a></div>
    <ul class="franchise-grid list-none">${seriesCards}</ul>
  </section>
  <div class="home-columns">
    <section class="home-section" aria-labelledby="featured-title">
      <div class="section-heading"><h2 id="featured-title">Start exploring</h2></div>
      <ul class="article-grid article-grid--network list-none">${franchises.map(({ featured }) => articleCard(bySlug.get(featured[0]), url)).join('')}</ul>
    </section>
    <section class="home-section" aria-labelledby="news-title">
      <div class="section-heading"><h2 id="news-title">Franchise news</h2><a href="${url('news/')}">News archive</a></div>
      <ul class="news-panel list-none">${news.slice(0, 3).map(item => newsItem(item, url, true)).join('')}</ul>
    </section>
  </div>`;
}

function seriesNav(url, selected) {
  return `<nav class="category-nav series-nav" aria-label="Switch franchises">${franchises.map(({ slug, title }) => (
    `<a class="chip" ${slug === selected ? 'aria-current="page"' : ''} href="${url(seriesPath(slug))}">${escape(title)}</a>`
  )).join('')}</nav>`;
}

function hackHome(url) {
  const franchise = byFranchise.get('dot-hack');
  const hackArticles = articles.filter(article => article.franchise === franchise.slug);
  const categoryCards = categories.map(category => {
    const count = hackArticles.filter(article => article.category === category.slug).length;
    return `<li><a class="category-card category--${category.slug}" href="${escape(url(searchPath(franchise.slug, category.slug)))}">
      <span class="category-icon">${icon(category.icon)}</span>
      <h3>${escape(category.title)}</h3>
      <p>${escape(category.description)}</p>
      <span class="category-count">${count} articles</span>
    </a></li>`;
  }).join('');
  return `${breadcrumb([['Home', url()], ['.hack', '']])}
  ${seriesNav(url, franchise.slug)}
  <section class="landing-hero landing-hero--series series--dot-hack" aria-labelledby="hero-title">
    <div class="landing-copy">
      <p class="eyebrow landing-kicker">The .hack fan wiki</p>
      <h1 id="hero-title">Log in to<br><span>The World.</span></h1>
      <p class="landing-description">Explore the games, characters, and stories of .hack. Story spoilers are hidden by default.</p>
      ${searchForm(url, false, franchise.slug)}
      <a class="hero-start" href="${url(pathTo('starting-guide'))}">New to .hack? Start here</a>
    </div>
    ${landingImage(franchise.slug, url)}
  </section>
  <section class="home-section home-categories" aria-labelledby="category-title">
    <div class="section-heading">
      <h2 id="category-title">Explore the archive</h2>
      <a href="${url(searchPath(franchise.slug))}">Browse all ${hackArticles.length} .hack articles</a>
    </div>
    <ul class="category-grid list-none">${categoryCards}</ul>
  </section>
  <div class="home-columns">
    <section class="home-section" aria-labelledby="featured-title">
      <div class="section-heading"><h2 id="featured-title">Featured articles</h2></div>
      <ul class="article-grid article-grid--network list-none">${franchise.featured.map(slug => articleCard(bySlug.get(slug), url)).join('')}</ul>
    </section>
    <section class="home-section" aria-labelledby="news-title">
      <div class="section-heading"><h2 id="news-title">Franchise news</h2><a href="${url('news/')}">News archive</a></div>
      <ul class="news-panel list-none">${news.filter(item => bySlug.get(item.article).franchise === franchise.slug).slice(0, 2).map(item => newsItem(item, url, true)).join('')}</ul>
    </section>
  </div>`;
}

function seriesPage(franchise, url) {
  if (franchise.slug === 'dot-hack') return hackHome(url);
  const entries = articles.filter(article => article.franchise === franchise.slug);
  const groups = categories.filter(category => entries.some(article => article.category === category.slug));
  return `${breadcrumb([['Home', url()], [franchise.title, '']])}
    ${seriesNav(url, franchise.slug)}
    <header class="landing-hero landing-hero--series series--${franchise.slug}">
      <div class="landing-copy">
        <p class="eyebrow landing-kicker">${escape(franchise.kicker)}</p>
        <h1>${escape(franchise.title)}</h1>
        <p class="landing-description">${escape(franchise.description)}</p>
        <div class="series-actions">
          <a class="button" href="${url(pathTo(franchise.start))}">Start here</a>
          <a href="${url(searchPath(franchise.slug))}">Search this franchise</a>
          <a href="${url('timeline/#timeline-' + franchise.slug)}">See the timeline</a>
        </div>
      </div>
      ${landingImage(franchise.slug, url)}
    </header>
    ${franchise.readingPaths ? `<section class="home-section" aria-labelledby="series-reading-paths">
      <div class="section-heading"><h2 id="series-reading-paths">Reading paths</h2><a href="${url(searchPath(franchise.slug))}">All ${entries.length} articles</a></div>
      <ul class="series-paths list-none">${franchise.readingPaths.map(({ title, description, entries: slugs }) => `<li class="series-path">
        <h3>${escape(title)}</h3>
        <p>${escape(description)}</p>
        <ol class="series-path-links list-none">${slugs.map(slug => `<li>${articleLink(slug, url)}</li>`).join('')}</ol>
      </li>`).join('')}</ul>
    </section>` : `<section class="home-section" aria-labelledby="series-featured">
      <div class="section-heading"><h2 id="series-featured">Featured articles</h2><a href="${url(searchPath(franchise.slug))}">All ${entries.length} articles</a></div>
      <ul class="article-grid article-grid--network list-none">${franchise.featured.map(slug => articleCard(bySlug.get(slug), url)).join('')}</ul>
    </section>`}
    ${groups.map(group => `<section class="browse-group series-browse">
      <div class="section-heading"><h2>${escape(group.title)}</h2><a href="${escape(url(searchPath(franchise.slug, group.slug)))}">View category</a></div>
      ${cardList(alpha(entries.filter(article => article.category === group.slug)), url)}
    </section>`).join('')}`;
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
  const description = category?.description ?? 'Find games, anime, characters, and lore across all four franchises.';
  const trail = [['Home', url()], ...(category ? [['Browse', url('browse/')]] : []), [title, '']];
  const content = category
    ? `<h2 class="visually-hidden">Articles in ${escape(title)}</h2>${cardList(alpha(articles.filter(article => article.category === slug)), url)}`
    : categories.map(group => `<section class="browse-group">
        <div class="section-heading"><h2>${group.title}</h2><a href="${url(categoryPath(group.slug))}">View category</a></div>
        ${cardList(alpha(articles.filter(article => article.category === group.slug)), url)}
      </section>`).join('');
  return `${breadcrumb(trail)}
    <header class="page-heading"><h1>${escape(title)}</h1><p>${escape(description)}</p></header>
    ${seriesNav(url)}${categoryNav(url, slug)}${content}`;
}

function articlePage(article, url) {
  const category = byCategory.get(article.category);
  const franchise = byFranchise.get(article.franchise);
  const trail = [['Home', url()], [franchise.title, url(seriesPath(franchise.slug))], [category.title, url(searchPath(franchise.slug, category.slug))], [article.title, '']];
  const hackFile = ['characters', 'lore'].includes(article.category) ? 'world' : article.category;
  const file = franchise.slug === 'dot-hack' ? hackFile : 'franchise-articles';
  const art = articleArt.get(article.slug);
  const illustration = `<img src="${url(art.src)}" alt="${escape(art.alt)}" decoding="async">`;
  const portrait = article.portrait ? `<div class="character-portrait">${illustration}</div>` : '';
  const scene = article.portrait ? '' : `<figure class="article-scene">${illustration}</figure>`;
  const storySections = article.spoiler?.sections ?? [];
  const spoiler = article.spoiler
    ? `<details class="spoiler-panel" data-spoiler id="story-notes">
        <summary>${icon('eye')}<span><strong>Story spoilers</strong><small>${escape(article.spoiler.warning)}</small></span></summary>
        <div class="spoiler-content" data-nosnippet>
          ${paragraphs(article.spoiler.paragraphs ?? [])}
          ${storySections.map(section => `<section><h3>${escape(section.heading)}</h3>${paragraphs(section.paragraphs)}</section>`).join('')}
        </div>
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
      <p class="eyebrow">${escape(franchise.title)} <span>·</span> ${escape(article.era)}</p>
      <h1>${escape(article.title)}</h1>
      <p>${escape(article.summary)}</p>
    </header>
    <div class="article-layout">
      <aside class="article-sidebar" aria-label="Article information">
        <section class="info-panel">${portrait}
          <h2>At a glance</h2>
          <dl>${article.facts.map(([term, value]) => `<div><dt>${escape(term)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
        </section>
        <nav class="info-panel toc" aria-label="On this page">
          <h2>On this page</h2>
          <ul class="list-none">${sectionLinks}${spoiler ? '<li><a href="#story-notes">Story spoilers</a></li>' : ''}<li><a href="#references">Sources</a></li></ul>
        </nav>
      </aside>
      <div class="article-body">
        ${scene}${sections}${spoiler}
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

function timelineEntries(items, url, heading = 'h3') {
  return `<ol class="timeline list-none">${items.map(([year, title, description, links, source]) => `<li class="timeline-item">
      <div class="timeline-year">${escape(year)}</div>
      <div class="timeline-content">
        <${heading}>${escape(title)}</${heading}>
        <p>${escape(description)}</p>
        <ul class="list-none timeline-links">${links.map(slug => `<li>${articleLink(slug, url)}</li>`).join('')}</ul>
        <div class="timeline-source">${sourceLink(source)}</div>
      </div>
    </li>`).join('')}</ol>`;
}

function timeline(url) {
  const timelines = franchises.map(franchise => {
    const subtitle = franchise.slug === 'cyberpunk' ? 'Selected in-universe dates.' : 'Selected release milestones.';
    const contents = franchise.timeline
      ? `<p>${subtitle}</p>${timelineEntries(franchise.timeline, url)}`
      : `<h3 id="releases">Release history</h3><p>Selected milestones, starting with the original Japanese releases.</p>
        ${timelineEntries(releaseTimeline, url, 'h4')}
        <h3 id="story">In-universe dates</h3><p>The years in which the main early stories take place.</p>
        ${timelineEntries(storyTimeline, url, 'h4')}`;
    return `<section class="timeline-section" id="timeline-${franchise.slug}">
      <div class="section-heading"><h2>${escape(franchise.title)}</h2><a href="${url(seriesPath(franchise.slug))}">Franchise home</a></div>
      ${contents}
    </section>`;
  }).join('');
  return `${breadcrumb([['Home', url()], ['Timeline', '']])}
    <header class="page-heading"><h1>Franchise timelines</h1><p>Release milestones and story dates, organized by franchise.</p></header>
    <nav class="category-nav" aria-label="Timeline sections">${franchises.map(franchise => `<a class="chip" href="#timeline-${franchise.slug}">${escape(franchise.title)}</a>`).join('')}</nav>
    ${timelines}`;
}

function newsPage(url) {
  return `${breadcrumb([['Home', url()], ['News', '']])}
    <header class="page-heading"><h1>Franchise news</h1><p>Selected announcements and release milestones from the studios and publishers.</p></header>
    <ul class="news-panel news-panel--wide list-none">${news.map(item => newsItem(item, url)).join('')}</ul>`;
}

function searchPage(url) {
  return `${breadcrumb([['Home', url()], ['Search', '']])}
    <header class="page-heading"><h1>Search the archive</h1><p>Find a title, character, or term from The World.</p></header>
    ${searchForm(url, true)}
    <div class="search-controls" data-search-controls hidden>
      <div>
        <label for="search-franchise">Franchise</label>
        <select id="search-franchise" data-search-franchise><option value="">All franchises</option>
          ${franchises.map(franchise => `<option value="${franchise.slug}">${escape(franchise.title)}</option>`).join('')}
        </select>
      </div>
      <div>
        <label for="search-category">Category</label>
        <select id="search-category" data-search-category><option value="">All categories</option>
          ${categories.map(category => `<option value="${category.slug}">${escape(category.title)}</option>`).join('')}
        </select>
      </div>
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
    <header class="page-heading"><h1>About ${siteName}</h1><p>A shared reference for fans of Dragon Ball, Gundam, .hack, and Cyberpunk.</p></header>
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
        <p>Use the work itself or an official source to establish canon. Name the continuity and attribute details to the edition or adaptation that presents them. Label community transcripts, player guides, and fan interpretations. Mark sources that contain plot details.</p>
      </section>
      <section class="article-section"><h2>Credits</h2>
        <p>The series names and characters belong to their respective rights holders. ${siteName} uses original summaries and artwork made for this site.</p>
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
    if (!byFranchise.has(article.franchise)) throw new Error(`Unknown franchise on ${article.slug}`);
    if (!article.sections.length || !article.sources.length) throw new Error(`Missing content on ${article.slug}`);
    const hasScene = Object.hasOwn(sceneDescriptions, article.slug);
    if (Boolean(article.portrait) === hasScene) throw new Error(`Expected one illustration on ${article.slug}`);
    for (const related of article.related) {
      if (!bySlug.has(related)) throw new Error(`Unknown related article: ${article.slug} → ${related}`);
    }
    for (const ref of article.sources) {
      if (!Object.hasOwn(sources, ref)) throw new Error(`Unknown source: ${article.slug} → ${ref}`);
    }
  }
  for (const slug of Object.keys(sceneDescriptions)) {
    if (!bySlug.has(slug)) throw new Error(`Unknown article for scene: ${slug}`);
  }
  for (const franchise of franchises) {
    const pathEntries = franchise.readingPaths?.flatMap(path => path.entries) ?? [];
    for (const slug of [franchise.start, ...franchise.featured, ...pathEntries]) {
      if (bySlug.get(slug)?.franchise !== franchise.slug) throw new Error(`Invalid franchise feature: ${slug}`);
    }
  }
}

async function writePage(file, options) {
  const filename = join(outputDir, file);
  await mkdir(dirname(filename), { recursive: true });
  await writeFile(filename, layout(options));
}

validateContent();
const articleArt = new Map(await Promise.all(
  articles.map(async ({ slug, portrait }) => {
    const path = portrait ? `assets/characters/${slug}.png` : `assets/scenes/${slug}.webp`;
    return [slug, { src: await versionedAsset(path), alt: portrait ?? sceneDescriptions[slug] }];
  }),
));
const landingDescriptions = [
  ['archive', 'A glowing brass armillary and open atlas inside a starlit observatory'],
  ...franchises.map(({ slug, landingArtAlt }) => [slug, landingArtAlt]),
];
const landingArt = new Map(await Promise.all(landingDescriptions.map(async ([slug, alt]) => {
  const [src, small] = await Promise.all([
    versionedAsset(`assets/landing/${slug}.webp`),
    versionedAsset(`assets/landing/${slug}-720.webp`),
  ]);
  return [slug, { src, small, alt }];
})));
await mkdir(outputDir, { recursive: true });
await cp(publicDir, outputDir, { recursive: true, force: true });
await writeFile(join(outputDir, '.nojekyll'), '');

// Only include reader-safe fields here. Story notes stay out of client-side search.
const index = articles.map(({ slug, title, category, era, type, summary, aliases, franchise }) => ({
  slug, title, category, era, type, summary, aliases, franchise, franchiseName: byFranchise.get(franchise).title,
}));
await writeFile(join(outputDir, 'assets', 'search-index.json'), JSON.stringify(index));

await Promise.all([
  writePage('index.html', { description: 'Linked fan wikis for Dragon Ball, Gundam, .hack, and Cyberpunk.', content: home }),
  writePage('browse/index.html', { title: 'Browse', description: `Browse every article on ${siteName}.`, content: browse, depth: 1, active: 'browse/' }),
  writePage('timeline/index.html', { title: 'Franchise timelines', description: 'Selected release and story dates across the four franchises.', content: timeline, depth: 1, active: 'timeline/' }),
  writePage('news/index.html', { title: 'Franchise news', description: 'Selected franchise announcements and release dates.', content: newsPage, depth: 1, active: 'news/' }),
  writePage('search/index.html', { title: 'Search', description: `Search ${siteName}.`, content: searchPage, depth: 1, active: 'search/' }),
  writePage('about/index.html', { title: 'About and contributions', description: `Help improve ${siteName}.`, content: about, depth: 1, active: 'about/' }),
  writePage('404.html', { title: 'Page not found', description: `Find the page you were looking for on ${siteName}.`, content: missing, absolute: true, active: '404' }),
  ...franchises.map(franchise => writePage(`${seriesPath(franchise.slug)}index.html`, {
    title: franchise.title, description: franchise.description, depth: 2, active: 'series/', content: url => seriesPage(franchise, url),
  })),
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
console.log(`Built ${articles.length} articles across ${franchises.length} franchises in dist/.`);
