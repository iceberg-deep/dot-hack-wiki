const spoilerKey = 'dot-hack-archive-spoilers';
const spoilerToggle = document.querySelector('[data-spoiler-toggle]');

function updateSpoilers(show) {
  spoilerToggle.setAttribute('aria-pressed', String(show));
  spoilerToggle.querySelector('[data-spoiler-label]').textContent = show ? 'Spoilers on' : 'Spoilers off';
  document.querySelectorAll('[data-spoiler]').forEach(panel => { panel.open = show; });
}

if (spoilerToggle) {
  let showSpoilers = false;
  try {
    showSpoilers = localStorage.getItem(spoilerKey) === 'show';
  } catch {
    // The control still works for the current page when storage is unavailable.
  }
  updateSpoilers(showSpoilers);
  spoilerToggle.hidden = false;
  spoilerToggle.addEventListener('click', () => {
    const show = spoilerToggle.getAttribute('aria-pressed') !== 'true';
    updateSpoilers(show);
    try {
      localStorage.setItem(spoilerKey, show ? 'show' : 'hide');
    } catch {}
  });
  window.addEventListener('storage', event => {
    if (event.key === spoilerKey) updateSpoilers(event.newValue === 'show');
  });
}

const searchInput = document.querySelector('[data-search-input]');
document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
  if (event.target instanceof Element && event.target.closest('input, select, textarea, button, [contenteditable]')) return;
  event.preventDefault();
  if (searchInput) searchInput.focus();
  else document.querySelector('.header-search')?.click();
});

const normalize = value => value
  .normalize('NFKD')
  .replace(/\p{Mark}/gu, '')
  .toLowerCase()
  .replace(/[^\p{Letter}\p{Number}]+/gu, ' ')
  .trim();
const squeeze = value => value.replaceAll(' ', '');

function relevance(article, query, words) {
  if (!query) return 1;
  const joined = squeeze(query);
  if (article.titleKey === query || squeeze(article.titleKey) === joined) return 5;
  if (article.titleKey.includes(query) || squeeze(article.titleKey).includes(joined)) return 4;
  if (article.aliasKeys.some(alias => alias === query || squeeze(alias) === joined)) return 3;
  if (words.every(word => article.titleKey.includes(word))) return 2;
  if (words.every(word => article.searchable.includes(word))) return 1;
  return 0;
}

function resultCard(article, base) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.className = 'article-card';
  link.href = `${base}${article.slug}/`;

  const type = document.createElement('div');
  type.className = 'article-card-type';
  type.textContent = `${article.franchiseName} · ${article.type}`;
  const title = document.createElement('h3');
  title.textContent = article.title;
  const description = document.createElement('p');
  description.textContent = article.summary;
  link.append(type, title, description);
  item.append(link);
  return item;
}

async function initializeSearch(results) {
  const status = results.querySelector('[data-search-status]');
  const list = results.querySelector('[data-search-list]');
  const browse = results.querySelector('[data-search-browse]');
  const controls = document.querySelector('[data-search-controls]');
  const franchise = controls.querySelector('[data-search-franchise]');
  const category = controls.querySelector('[data-search-category]');
  const parameters = new URLSearchParams(location.search);
  searchInput.value = parameters.get('q') ?? '';
  franchise.value = parameters.get('franchise') ?? '';
  if (!franchise.value) franchise.selectedIndex = 0;
  category.value = parameters.get('category') ?? '';
  if (!category.value) category.selectedIndex = 0;

  let articles;
  status.textContent = 'Loading articles…';
  try {
    const response = await fetch(results.dataset.indexUrl);
    if (!response.ok) throw new Error(`Search index HTTP ${response.status}`);
    articles = (await response.json()).map(article => {
      const titleKey = normalize(article.title);
      const aliasKeys = (article.aliases ?? []).map(normalize);
      const searchable = [titleKey, ...aliasKeys, normalize(`${article.summary} ${article.type} ${article.era} ${article.franchiseName}`)].join(' ');
      return { ...article, titleKey, aliasKeys, searchable };
    });
  } catch {
    status.textContent = 'Search is unavailable right now.';
    browse.hidden = false;
    return;
  }

  function render(updateAddress = false) {
    const query = normalize(searchInput.value);
    const words = query.split(' ');
    const matches = articles
      .filter(article => !franchise.value || article.franchise === franchise.value)
      .filter(article => !category.value || article.category === category.value)
      .map(article => ({ article, score: relevance(article, query, words) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score || a.article.title.localeCompare(b.article.title, 'en', { ignorePunctuation: true, numeric: true }));

    status.textContent = matches.length
      ? `${matches.length} ${matches.length === 1 ? 'article' : 'articles'}`
      : 'No articles found. Try another term or category.';
    browse.hidden = matches.length > 0;
    list.replaceChildren(...matches.map(({ article }) => resultCard(article, results.dataset.articleBase)));

    if (updateAddress) {
      const address = new URL(location.href);
      const cleaned = searchInput.value.trim();
      if (cleaned) address.searchParams.set('q', cleaned);
      else address.searchParams.delete('q');
      if (franchise.value) address.searchParams.set('franchise', franchise.value);
      else address.searchParams.delete('franchise');
      if (category.value) address.searchParams.set('category', category.value);
      else address.searchParams.delete('category');
      history.replaceState(null, '', address);
    }
  }

  render();
  controls.hidden = false;
  searchInput.addEventListener('input', () => render(true));
  franchise.addEventListener('change', () => render(true));
  category.addEventListener('change', () => render(true));
  searchInput.form.addEventListener('submit', event => {
    event.preventDefault();
    render(true);
  });
}

const searchResults = document.querySelector('[data-search-results]');
if (searchResults) initializeSearch(searchResults);
