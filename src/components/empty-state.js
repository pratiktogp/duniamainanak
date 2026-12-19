/**
 * Komponen Empty State sederhana dan tenang.
 */

import { escapeHtml } from '../services/catalog-service.js';

export function renderEmptyState(container, options = {}) {
  if (!container) return;

  const variant = options.variant || 'catalog-empty';
  const onResetFilters = options.onResetFilters;

  if (variant === 'no-filter-match') {
    container.innerHTML = `
      <div class="empty-state" role="status">
        <div class="empty-state__icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
        </div>
        <h3 class="empty-state__title">Tidak ada mainan yang cocok</h3>
        <p class="empty-state__text">
          Coba ubah kata kunci atau pilih filter usia dan kategori lain.
        </p>
        <button type="button" class="btn-secondary" id="empty-reset-filters-btn">
          Reset Filter
        </button>
      </div>
    `;

    const resetBtn = container.querySelector('#empty-reset-filters-btn');
    if (resetBtn && typeof onResetFilters === 'function') {
      resetBtn.addEventListener('click', onResetFilters);
    }
    return;
  }

  const title = options.title || 'Katalog sedang disiapkan';
  const description =
    options.description ||
    'Kurasi mainan edukatif akan segera ditampilkan di sini.';

  container.innerHTML = `
    <div class="empty-state" role="status">
      <div class="empty-state__icon" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 17a7 7 0 0 1 14 0"></path>
          <path d="M8.5 17a3.5 3.5 0 0 1 7 0"></path>
          <line x1="4" y1="17" x2="20" y2="17"></line>
        </svg>
      </div>
      <h3 class="empty-state__title">${escapeHtml(title)}</h3>
      <p class="empty-state__text">${escapeHtml(description)}</p>
    </div>
  `;
}
