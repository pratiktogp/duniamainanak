/**
 * Komponen Empty State bersih tanpa data produk palsu.
 * Membedakan dua skenario:
 * 1. Katalog belum terhubung ke Apps Script (ENABLE_API_FETCH: false) / sheet masih kosong.
 * 2. Filter pencarian tidak menemukan kecocokan.
 */

import { APP_CONFIG } from '../config/app-config.js';
import { buildCatalogUrl } from '../services/url-service.js';
import { escapeHtml } from '../services/catalog-service.js';

export function renderEmptyState(container, options = {}) {
  if (!container) return;

  const variant = options.variant || 'catalog-ready';
  const connectionStatus = options.connectionStatus || 'disabled';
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
          Coba ubah kata kunci pencarian atau pilih rentang usia lain untuk melihat seluruh kurasi yang tersedia.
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

  const isSkeletonMode = connectionStatus === 'disabled' || connectionStatus === 'unconfigured';
  const title =
    options.title ||
    (isSkeletonMode
      ? 'Katalog Siap Terhubung ke Google Spreadsheet'
      : 'Belum Ada Produk Aktif di Sheet PRODUCTS');

  const description =
    options.description ||
    (isSkeletonMode
      ? 'Kerangka katalog TumbuhCerdas tidak menggunakan data produk palsu. Aktifkan endpoint Google Apps Script (ENABLE_API_FETCH: true) pada src/config/app-config.js untuk menampilkan produk nyata dari 8 sheet Spreadsheet.'
      : 'Koneksi Apps Script aktif, namun belum ditemukan baris produk berstatus aktif pada sheet PRODUCTS.');

  const showCatalogAction = options.showCatalogAction ?? false;

  container.innerHTML = `
    <div class="empty-state" role="status">
      <div class="empty-state__icon" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="3"></rect>
          <line x1="3" y1="10" x2="21" y2="10"></line>
          <line x1="9" y1="10" x2="9" y2="20"></line>
        </svg>
      </div>

      <h3 class="empty-state__title">${escapeHtml(title)}</h3>
      <p class="empty-state__text">${escapeHtml(description)}</p>

      <div class="empty-state__meta" aria-label="Status integrasi data">
        <span class="status-pill status-pill--accent">
          ENABLE_API_FETCH: ${APP_CONFIG.ENABLE_API_FETCH ? 'true' : 'false'}
        </span>
        <span class="status-pill">8 Sheet Terpetakan</span>
        <span class="status-pill">Tanpa Data Produk Palsu</span>
      </div>

      <div class="empty-state__actions">
        ${
          showCatalogAction
            ? `<a class="btn-pill btn-pill--primary" href="${buildCatalogUrl()}">Buka Halaman Katalog</a>`
            : ''
        }
        <a
          class="btn-pill btn-pill--secondary"
          href="${escapeHtml(APP_CONFIG.SPREADSHEET_URL)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Buka Sumber Spreadsheet
        </a>
      </div>
    </div>
  `;
}
