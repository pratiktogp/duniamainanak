/**
 * Komponen pendukung untuk slot BANNERS, CATEGORIES/SKILLS, ARTICLES, dan pesan error API.
 */

import { getAgeBadgeTheme } from '../config/theme-config.js';
import { buildCatalogUrl } from '../services/url-service.js';
import { escapeHtml } from '../services/catalog-service.js';

export function renderBanners(container, banners = []) {
  if (!container) return;
  if (!banners || banners.length === 0) {
    container.hidden = true;
    container.innerHTML = '';
    return;
  }

  const banner = banners[0];
  container.hidden = false;
  container.innerHTML = `
    <div class="container">
      <div class="promo-banner">
        <div>
          <h2 class="promo-banner__title">${escapeHtml(banner.title)}</h2>
          ${
            banner.subtitle
              ? `<p class="promo-banner__subtitle">${escapeHtml(banner.subtitle)}</p>`
              : ''
          }
        </div>
        ${
          banner.cta_label && banner.cta_url
            ? `<a
                class="btn-pill btn-pill--primary"
                href="${escapeHtml(banner.cta_url)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${escapeHtml(banner.cta_label)}
              </a>`
            : ''
        }
      </div>
    </div>
  `;
}

export function renderTaxonomyPreview(container, categories = [], skills = []) {
  if (!container) return;

  if (categories.length === 0 && skills.length === 0) {
    container.innerHTML = `
      <div class="empty-state" role="status">
        <h3 class="empty-state__title">Kategori &amp; Keterampilan Otomatis dari Spreadsheet</h3>
        <p class="empty-state__text">
          Daftar kategori mainan (sheet <code>CATEGORIES</code>) dan fokus stimulasi (sheet <code>SKILLS</code>) akan tampil di sini secara otomatis saat integrasi Apps Script diaktifkan.
        </p>
      </div>
    `;
    return;
  }

  const categoryCards = categories.map(
    (cat) => `
      <a class="taxonomy-card" href="${buildCatalogUrl({ category: cat.slug || cat.category_id })}">
        <span class="status-pill status-pill--accent">Kategori</span>
        <span class="taxonomy-card__name">${escapeHtml(cat.name)}</span>
        ${cat.description ? `<span class="taxonomy-card__desc">${escapeHtml(cat.description)}</span>` : ''}
      </a>
    `
  );

  const skillCards = skills.map(
    (skill) => `
      <a class="taxonomy-card" href="${buildCatalogUrl({ skill: skill.slug || skill.skill_id })}">
        <span class="status-pill">Stimulasi</span>
        <span class="taxonomy-card__name">${escapeHtml(skill.name)}</span>
        ${
          skill.description
            ? `<span class="taxonomy-card__desc">${escapeHtml(skill.description)}</span>`
            : ''
        }
      </a>
    `
  );

  container.innerHTML = `<div class="taxonomy-grid">${[...categoryCards, ...skillCards].join('')}</div>`;
}

export function renderArticlesSection(container, articles = []) {
  if (!container) return;

  if (!articles || articles.length === 0) {
    container.innerHTML = `
      <div class="empty-state" role="status">
        <h3 class="empty-state__title">Panduan Orang Tua Menunggu Data Sheet ARTICLES</h3>
        <p class="empty-state__text">
          Artikel panduan memilih mainan sesuai tahap perkembangan anak akan dimuat langsung dari sheet <code>ARTICLES</code> setelah integrasi Apps Script diaktifkan.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="article-grid">
      ${articles
        .map((article) => {
          const ageCode = article.ageGroup?.code;
          const badgeTheme = getAgeBadgeTheme(ageCode);
          return `
            <article class="article-card">
              <div class="article-card__body">
                ${
                  ageCode
                    ? `<div><span class="age-badge ${badgeTheme.tierClass}">Usia ${escapeHtml(ageCode)}</span></div>`
                    : ''
                }
                <h3 class="article-card__title">${escapeHtml(article.title)}</h3>
                ${
                  article.excerpt
                    ? `<p class="article-card__excerpt">${escapeHtml(article.excerpt)}</p>`
                    : ''
                }
                ${
                  article.article_url
                    ? `<a
                        class="article-card__link"
                        href="${escapeHtml(article.article_url)}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Baca Panduan &rarr;
                      </a>`
                    : ''
                }
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

export function renderErrorNotice(container, error) {
  if (!container) return;
  if (!error) {
    container.hidden = true;
    container.innerHTML = '';
    return;
  }

  container.hidden = false;
  container.innerHTML = `
    <div class="notice-banner" role="alert">
      Gagal memuat data dari Apps Script: ${escapeHtml(error.message || 'Kesalahan jaringan')}.
      Menampilkan kerangka tampilan aman tanpa data palsu.
    </div>
  `;
}
