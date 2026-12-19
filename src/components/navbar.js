/**
 * Komponen Header / Navbar minimal untuk Dunia Main Anak.
 */

import { resolvePath } from '../services/url-service.js';
import { escapeHtml } from '../services/catalog-service.js';

export function renderNavbar(container, options = {}) {
  if (!container) return;

  const siteName = options.siteName || 'Dunia Main Anak';
  const hasArticles = Boolean(options.hasArticles);
  const homeUrl = resolvePath('index.html');
  const logoSrc = resolvePath('public/icons/logo-mark.svg');

  container.className = 'site-header';
  container.innerHTML = `
    <div class="container">
      <nav class="navbar" aria-label="Navigasi utama">
        <a class="brand" href="${homeUrl}" aria-label="${escapeHtml(siteName)} Beranda">
          <img class="brand__logo" src="${logoSrc}" alt="" width="32" height="32" />
          <span class="brand__name">${escapeHtml(siteName)}</span>
        </a>

        <div class="navbar__links">
          <a class="navbar__link" href="#katalog">Katalog</a>
          ${hasArticles ? '<a class="navbar__link" href="#panduan">Panduan</a>' : ''}
        </div>
      </nav>
    </div>
  `;
}
