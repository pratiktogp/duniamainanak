/**
 * Entry point & controller tunggal untuk katalog satu-halaman Dunia Main Anak.
 */

import { APP_CONFIG } from '../config/app-config.js';
import { filterAndSortProducts, loadCatalogData } from '../services/catalog-service.js';
import { readCatalogQuery, syncCatalogQuery } from '../services/url-service.js';
import { renderNavbar } from '../components/navbar.js';
import { renderFilterBar } from '../components/filter-bar.js';
import { renderProductGrid } from '../components/product-card.js';
import { renderEmptyState } from '../components/empty-state.js';
import { renderArticlesSection } from '../components/section-states.js';
import { renderFooter } from '../components/footer.js';

async function initApp() {
  const headerEl = document.getElementById('site-header');
  const searchFormEl = document.getElementById('catalog-search-form');
  const searchInputEl = document.getElementById('catalog-search-input');
  const searchClearEl = document.getElementById('catalog-search-clear');
  const filterBarEl = document.getElementById('catalog-filter-bar');
  const productsSlotEl = document.getElementById('catalog-products-slot');
  const guidesSectionEl = document.getElementById('panduan');
  const articlesContainerEl = document.getElementById('articles-preview-slot');
  const footerEl = document.getElementById('site-footer');

  // Tampilkan header & state loading ringan segera
  renderNavbar(headerEl, { siteName: APP_CONFIG.SITE_NAME, hasArticles: false });
  if (productsSlotEl) {
    productsSlotEl.innerHTML = '<p class="loading-state">Memuat katalog mainan...</p>';
  }

  const store = await loadCatalogData();
  const visibleArticles = (store.articles || []).slice(0, APP_CONFIG.HOME_ARTICLES_LIMIT);
  const hasArticles = visibleArticles.length > 0;
  const siteName = store.settings.site_title || store.settings.site_name || APP_CONFIG.SITE_NAME;

  let filters = readCatalogQuery();
  let debounceTimer = null;

  renderNavbar(headerEl, { siteName, hasArticles });

  function syncSearchControls() {
    if (searchInputEl && searchInputEl.value !== filters.q) {
      searchInputEl.value = filters.q;
    }
    if (searchClearEl) {
      searchClearEl.hidden = !filters.q;
    }
  }

  function resetAllFilters() {
    filters = { q: '', age: '', category: '', skill: '', sort: 'featured' };
    syncSearchControls();
    updateCatalogView();
  }

  function updateCatalogView() {
    syncCatalogQuery(filters);

    const filtered = filterAndSortProducts(store.products, filters);

    renderFilterBar(filterBarEl, {
      ageTiers: store.ageTiers,
      categories: store.categories,
      skills: store.skills,
      filters,
      resultCount: filtered.length,
      onFilterChange: (patch) => {
        filters = { ...filters, ...patch };
        syncSearchControls();
        updateCatalogView();
      },
      onReset: resetAllFilters,
    });

    if (!productsSlotEl) return;

    if (filtered.length > 0) {
      productsSlotEl.className = 'product-grid';
      renderProductGrid(productsSlotEl, filtered);
      return;
    }

    productsSlotEl.className = '';
    const hasProductsInSource = store.products.length > 0;
    renderEmptyState(productsSlotEl, {
      variant: hasProductsInSource ? 'no-filter-match' : 'catalog-empty',
      onResetFilters: resetAllFilters,
    });
  }

  // Bind input pencarian sekali saja agar fokus mengetik tetap terjaga
  syncSearchControls();

  searchFormEl?.addEventListener('submit', (event) => {
    event.preventDefault();
    window.clearTimeout(debounceTimer);
    filters = { ...filters, q: searchInputEl?.value || '' };
    syncSearchControls();
    updateCatalogView();
  });

  searchInputEl?.addEventListener('input', (event) => {
    const nextVal = event.target.value;
    if (searchClearEl) {
      searchClearEl.hidden = !nextVal;
    }
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(() => {
      filters = { ...filters, q: nextVal };
      updateCatalogView();
    }, 150);
  });

  searchClearEl?.addEventListener('click', () => {
    window.clearTimeout(debounceTimer);
    filters = { ...filters, q: '' };
    syncSearchControls();
    updateCatalogView();
    searchInputEl?.focus();
  });

  updateCatalogView();

  if (guidesSectionEl && articlesContainerEl) {
    if (hasArticles) {
      guidesSectionEl.hidden = false;
      renderArticlesSection(articlesContainerEl, visibleArticles);
    } else {
      guidesSectionEl.hidden = true;
      articlesContainerEl.innerHTML = '';
    }
  }

  renderFooter(footerEl, { settings: store.settings });
}

initApp();
