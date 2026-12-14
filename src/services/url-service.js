/**
 * Helper path & query string agar semua tautan internal bekerja konsisten
 * baik di root (index.html), subhalaman (src/pages/*.html), maupun GitHub Pages subpath.
 */

export function getBasePath() {
  const attr = document.body?.dataset?.basePath;
  if (!attr || attr === '.') return '.';
  return attr.replace(/\/+$/, '');
}

export function resolvePath(relativeFromRoot) {
  const cleanTarget = String(relativeFromRoot || '').replace(/^\/+/, '');
  const base = getBasePath();
  if (base === '.') return `./${cleanTarget}`;
  return `${base}/${cleanTarget}`;
}

export function buildCatalogUrl(params = {}) {
  const baseCatalog = resolvePath('src/pages/catalog.html');
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      searchParams.set(key, String(value).trim());
    }
  });

  const qs = searchParams.toString();
  return qs ? `${baseCatalog}?${qs}` : baseCatalog;
}

/**
 * Memetakan tautan internal banner seperti "/kategori/motorik-halus"
 * atau "/artikel/<slug>" ke URL statis yang valid agar tidak 404.
 */
export function resolveBannerHref(rawLink = '') {
  const link = String(rawLink || '').trim();
  if (!link) return buildCatalogUrl();

  if (link.startsWith('http://') || link.startsWith('https://')) {
    return link;
  }

  const categoryMatch = link.match(/^\/?kategori\/([^/?#]+)/i);
  if (categoryMatch) {
    return buildCatalogUrl({ category: categoryMatch[1] });
  }

  const articleMatch = link.match(/^\/?artikel\/([^/?#]+)/i);
  if (articleMatch) {
    return `#artikel-${articleMatch[1]}`;
  }

  return buildCatalogUrl();
}

export function readCatalogQuery() {
  const params = new URLSearchParams(window.location.search);
  return {
    q: params.get('q') || '',
    age: params.get('age') || '',
    category: params.get('category') || '',
    skill: params.get('skill') || '',
    sort: params.get('sort') || 'featured',
  };
}

export function syncCatalogQuery(filters = {}) {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.age) params.set('age', filters.age);
  if (filters.category) params.set('category', filters.category);
  if (filters.skill) params.set('skill', filters.skill);
  if (filters.sort && filters.sort !== 'featured') params.set('sort', filters.sort);

  const queryString = params.toString();
  const nextUrl = queryString
    ? `${window.location.pathname}?${queryString}`
    : window.location.pathname;

  window.history.replaceState({}, '', nextUrl);
}
