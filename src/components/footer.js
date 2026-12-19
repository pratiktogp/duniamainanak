/**
 * Komponen Footer satu baris minimalis untuk Dunia Main Anak.
 */

import { APP_CONFIG } from '../config/app-config.js';
import { escapeHtml } from '../services/catalog-service.js';

export function renderFooter(container, options = {}) {
  if (!container) return;

  const settings = options.settings || {};
  const siteName = settings.site_title || settings.site_name || APP_CONFIG.SITE_NAME;
  const disclosure =
    settings.affiliate_disclaimer || settings.affiliate_disclosure || APP_CONFIG.AFFILIATE_DISCLOSURE;
  const year = new Date().getFullYear();

  container.className = 'site-footer';
  container.innerHTML = `
    <div class="container footer-inner">
      <div class="footer-info">
        <span class="footer-brand">${escapeHtml(siteName)}</span>
        <p class="footer-disclosure">${escapeHtml(disclosure)}</p>
      </div>
      <p class="footer-copy">&copy; ${year} ${escapeHtml(siteName)}</p>
    </div>
  `;
}
