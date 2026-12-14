/**
 * Controller halaman Katalog (src/pages/catalog.html).
 * Mendukung pencarian, filter tahap usia (0+, 1+, 3+), kategori, keterampilan,
 * pengurutan, dan sinkronisasi URL query string.
 */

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
  const summaryEl = document.getElementById('catalog-hero-summary');
  const productsSlotEl = document.getElementById('catalog-products-slot');
  const footerEl = document.getElementById('site-footer');

  const store = await loadCatalogData();
  let filters = readCatalogQuery();

  renderNavbar(headerEl, {
    activePage: 'catalog',
    siteName: store.settings.site_title || store.settings.site_name,
  });

  renderErrorNotice(errorEl, store.error);

  if (summaryEl) {
    summaryEl.innerHTML = `
      <span class="status-pill">${store.products.length} Produk Terkurasi</span>
      <span class="status-pill">${store.categories.length} Kategori</span>
    `;
  }

  function updateView() {
    syncCatalogQuery(filters);

    const filtered = filterAndSortProducts(store.products, filters);

    renderFilterBar(filterBarEl, {
      ageTiers: store.ageTiers,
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
      const activeTier = store.ageTiers.find(
        (ag) =>
          ag.slug.toLowerCase() === filters.age.toLowerCase() ||
          ag.code.toLowerCase() === filters.age.toLowerCase()
      );
      const activeGroup = store.ageGroups.find(
        (ag) =>
          ag.slug.toLowerCase() === filters.age.toLowerCase() ||
          ag.age_group_id.toLowerCase() === filters.age.toLowerCase()
      );
      const activeCategory = store.categories.find(
        (c) =>
          c.slug.toLowerCase() === filters.category.toLowerCase() ||
          c.category_id.toLowerCase() === filters.category.toLowerCase()
      );

      const parts = [];
      if (activeTier) parts.push(`Usia ${escapeHtml(activeTier.code)}`);
      else if (activeGroup) parts.push(`Usia ${escapeHtml(activeGroup.label)}`);
      if (activeCategory) parts.push(escapeHtml(activeCategory.name));

      const suffix = parts.length > 0 ? ` untuk <strong>${parts.join(' &middot; ')}</strong>` : '';
      countEl.innerHTML = `Menampilkan <strong>${filtered.length}</strong> produk${suffix}`;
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
      variant: hasProductsInSource ? 'no-filter-match' : 'catalog-empty',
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
