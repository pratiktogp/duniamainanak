/**
 * Controller halaman Katalog (src/pages/catalog.html).
 * Mendukung pencarian, filter tahap usia (0+, 1+, 3+), kategori, keterampilan,
 * pengurutan, dan sinkronisasi URL query string.
 */

import { APP_CONFIG } from '../config/app-config.js';
import {
  escapeHtml,
  filterAndSortProducts,
  loadCatalogData,
} from '../services/catalog-service.js';
import { readCatalogQuery, syncCatalogQuery } from '../services/url-service.js';
import { renderNavbar } from '../components/navbar.js';
import { renderFilterBar } from '../components/filter-bar.js';
import { renderProductGrid } from '../components/product-card.js';
import { renderEmptyState } from '../components/empty-state.js';
import { renderErrorNotice } from '../components/section-states.js';
import { renderFooter } from '../components/footer.js';

export async function initCatalogPage() {
  const headerEl = document.getElementById('site-header');
  const errorEl = document.getElementById('catalog-error-slot');
  const filterBarEl = document.getElementById('catalog-filter-bar');
  const countEl = document.getElementById('catalog-result-count');
  const statusEl = document.getElementById('catalog-connection-status');
  const productsSlotEl = document.getElementById('catalog-products-slot');
  const footerEl = document.getElementById('site-footer');

  const store = await loadCatalogData();
  let filters = readCatalogQuery();

  renderNavbar(headerEl, {
    activePage: 'catalog',
    siteName: store.settings.site_name,
  });

  renderErrorNotice(errorEl, store.error);

  if (statusEl) {
    const statusLabel =
      store.connectionStatus === 'connected'
        ? 'Terhubung ke Apps Script'
        : `Mode Kerangka (ENABLE_API_FETCH: ${APP_CONFIG.ENABLE_API_FETCH ? 'true' : 'false'})`;
    statusEl.textContent = statusLabel;
  }

  function updateView() {
    syncCatalogQuery(filters);

    const filtered = filterAndSortProducts(store.products, filters);

    renderFilterBar(filterBarEl, {
      ageGroups: store.ageGroups,
      categories: store.categories,
      skills: store.skills,
      filters,
      onFilterChange: (patch) => {
        filters = { ...filters, ...patch };
        updateView();
      },
      onReset: () => {
        filters = { q: '', age: '', category: '', skill: '', sort: 'featured' };
        updateView();
      },
    });

    if (countEl) {
      const activeAgeObj = store.ageGroups.find(
        (ag) =>
          ag.slug.toLowerCase() === filters.age.toLowerCase() ||
          ag.code.toLowerCase() === filters.age.toLowerCase()
      );
      const ageSuffix = activeAgeObj
        ? ` untuk <strong>Usia ${escapeHtml(activeAgeObj.code)}</strong>`
        : '';
      countEl.innerHTML = `Menampilkan <strong>${filtered.length}</strong> produk${ageSuffix}`;
    }

    if (!productsSlotEl) return;

    if (filtered.length > 0) {
      productsSlotEl.className = 'product-grid';
      renderProductGrid(productsSlotEl, filtered);
      return;
    }

    productsSlotEl.className = '';
    const hasProductsInSource = store.products.length > 0;
    renderEmptyState(productsSlotEl, {
      variant: hasProductsInSource ? 'no-filter-match' : 'catalog-ready',
      connectionStatus: store.connectionStatus,
      showCatalogAction: false,
      onResetFilters: () => {
        filters = { q: '', age: '', category: '', skill: '', sort: 'featured' };
        updateView();
      },
    });
  }

  updateView();
  renderFooter(footerEl, { settings: store.settings });
}

if (document.body?.dataset?.autoInit === 'catalog') {
  initCatalogPage();
}
