/**
 * Komponen Navbar responsif TumbuhCerdas.
 */

import { buildCatalogUrl, resolvePath } from '../services/url-service.js';
import { escapeHtml } from '../services/catalog-service.js';

export function renderNavbar(container, options = {}) {
  if (!container) return;

  const activePage = options.activePage || 'home';
  const siteName = options.siteName || 'TumbuhCerdas';
  const homeUrl = resolvePath('index.html');
  const catalogUrl = buildCatalogUrl();
  const logoSrc = resolvePath('public/icons/logo-mark.svg');

  const isHome = activePage === 'home';
  const isCatalog = activePage === 'catalog';

  container.className = `site-header${isHome ? ' site-header--hero' : ''}`;
  container.innerHTML = `
    <div class="container">
      <nav class="navbar" aria-label="Navigasi utama">
        <a class="brand" href="${homeUrl}" aria-label="${escapeHtml(siteName)} Beranda">
          <img class="brand__logo" src="${logoSrc}" alt="" width="38" height="38" />
          <span>Tumbuh<span class="brand__accent">Cerdas</span></span>
        </a>

        <button
          type="button"
          class="navbar__menu-toggle"
          id="navbar-menu-toggle"
          aria-expanded="false"
          aria-controls="navbar-nav-wrap"
          aria-label="Buka menu navigasi"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
            <line x1="4" y1="7" x2="20" y2="7"></line>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="17" x2="20" y2="17"></line>
          </svg>
        </button>

        <div class="navbar__nav-wrap" id="navbar-nav-wrap">
          <ul class="navbar__links">
            <li>
              <a class="navbar__link${isHome ? ' navbar__link--active' : ''}" href="${homeUrl}" ${isHome ? 'aria-current="page"' : ''}>
                Beranda
              </a>
            </li>
            <li>
              <a class="navbar__link${isCatalog ? ' navbar__link--active' : ''}" href="${catalogUrl}" ${isCatalog ? 'aria-current="page"' : ''}>
                Katalog
              </a>
            </li>
            <li>
              <a class="navbar__link" href="${buildCatalogUrl({ age: '0-plus' })}">Usia 0+</a>
            </li>
            <li>
              <a class="navbar__link" href="${buildCatalogUrl({ age: '1-plus' })}">Usia 1+</a>
            </li>
            <li>
              <a class="navbar__link" href="${buildCatalogUrl({ age: '3-plus' })}">Usia 3+</a>
            </li>
          </ul>
        </div>

        <div class="navbar__actions">
          <a class="btn-pill btn-pill--primary btn-pill--sm" id="nav-catalog-cta" href="${catalogUrl}">
            Jelajahi Katalog
          </a>
        </div>
      </nav>
    </div>
  `;

  const toggleBtn = container.querySelector('#navbar-menu-toggle');
  const navWrap = container.querySelector('#navbar-nav-wrap');
  if (toggleBtn && navWrap) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!expanded));
      navWrap.classList.toggle('is-open', !expanded);
    });
  }
}
