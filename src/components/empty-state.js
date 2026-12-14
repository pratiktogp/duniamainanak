/**
 * Komponen Empty State ramah pengguna tanpa istilah teknis.
 */

import { buildCatalogUrl } from '../services/url-service.js';
import { escapeHtml } from '../services/catalog-service.js';

export function renderEmptyState(container, options = {}) {
  if (!container) return;

  const variant = options.variant || 'catalog-empty';
  const onResetFilters = options.onResetFilters;

  if (variant === 'no-filter-match') {
    container.innerHTML = `
      <div class="empty-state" role="status">
        <div class="empty-state__icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
        </div>
        <h3 class="empty-state__title">Belum Ada Produk yang Sesuai Filter</h3>
        <p class="empty-state__text">
          Coba ubah kata kunci pencarian atau pilih tahap usia dan kategori lain untuk melihat pilihan mainan edukatif lainnya.
        </p>
        <div class="empty-state__actions">
          <button type="button" class="btn-pill btn-pill--secondary" id="empty-reset-filters-btn">
            Reset Semua Filter
          </button>
        </div>
      </div>
    `;

    const resetBtn = container.querySelector('#empty-reset-filters-btn');
    if (resetBtn && typeof onResetFilters === 'function') {
      resetBtn.addEventListener('click', onResetFilters);
    }
    return;
  }

  const title = options.title || 'Katalog Sedang Diperbarui';
  const description =
    options.description ||
    'Kami sedang menyiapkan kurasi mainan edukatif terbaik untuk tahap usia ini. Silakan cek kembali dalam waktu dekat.';
  const showCatalogAction = options.showCatalogAction ?? false;

  container.innerHTML = `
    <div class="empty-state" role="status">
      <div class="empty-state__icon" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="12" width="6" height="8" rx="1.5"></rect>
          <rect x="9" y="8" width="6" height="12" rx="1.5"></rect>
          <rect x="15" y="4" width="6" height="16" rx="1.5"></rect>
        </svg>
      </div>

      <h3 class="empty-state__title">${escapeHtml(title)}</h3>
      <p class="empty-state__text">${escapeHtml(description)}</p>

      ${
        showCatalogAction
          ? `<div class="empty-state__actions">
              <a class="btn-pill btn-pill--primary" href="${buildCatalogUrl()}">Buka Halaman Katalog</a>
            </div>`
          : ''
      }
    </div>
  `;
}
