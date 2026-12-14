/**
 * Komponen Footer Navy (#14213d) TumbuhCerdas.
 */

import { APP_CONFIG } from '../config/app-config.js';
import { buildCatalogUrl, resolvePath } from '../services/url-service.js';
import { escapeHtml } from '../services/catalog-service.js';

export function renderFooter(container, options = {}) {
  if (!container) return;

  const settings = options.settings || {};
  const siteName = settings.site_title || settings.site_name || APP_CONFIG.SITE_NAME;
  const tagline = settings.site_tagline || APP_CONFIG.SITE_TAGLINE;
  const disclosure =
    settings.affiliate_disclaimer || settings.affiliate_disclosure || APP_CONFIG.AFFILIATE_DISCLOSURE;
  const homeUrl = resolvePath('index.html');
  const homePageUrl = resolvePath('src/pages/home.html');
  const catalogUrl = buildCatalogUrl();
  const logoSrc = resolvePath('public/icons/logo-mark.svg');
  const year = new Date().getFullYear();

  container.className = 'site-footer';
  container.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-brand" href="${homeUrl}">
            <img class="brand__logo" src="${logoSrc}" alt="" width="36" height="36" />
            <span>Tumbuh<span class="footer-brand__accent">Cerdas</span></span>
          </a>
          <p class="footer-desc">${escapeHtml(tagline)}</p>
        </div>

        <div>
          <h2 class="footer-heading">Tahap Usia</h2>
          <ul class="footer-links">
            <li><a class="footer-link" href="${buildCatalogUrl({ age: '0-plus' })}">Usia 0+ (0–12 Bulan)</a></li>
            <li><a class="footer-link" href="${buildCatalogUrl({ age: '1-plus' })}">Usia 1+ (1–3 Tahun)</a></li>
            <li><a class="footer-link" href="${buildCatalogUrl({ age: '3-plus' })}">Usia 3+ (3+ Tahun)</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Navigasi</h2>
          <ul class="footer-links">
            <li><a class="footer-link" href="${homeUrl}">Beranda Utama</a></li>
            <li><a class="footer-link" href="${homePageUrl}">Halaman Home</a></li>
            <li><a class="footer-link" href="${catalogUrl}">Katalog Lengkap</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Keterbukaan Afiliasi</h2>
          <p class="footer-disclosure">${escapeHtml(disclosure)}</p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; ${year} ${escapeHtml(siteName)}. Katalog Kurasi Mainan Edukatif.</p>
        <p>Kurasi Tumbuh Kembang Anak &middot; Tautan Afiliasi Shopee</p>
      </div>
    </div>
  `;
}
