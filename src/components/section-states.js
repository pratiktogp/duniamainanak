/**
 * Komponen pendukung untuk sorotan banner, kategori & keterampilan, serta panduan orang tua
 * (termasuk dialog baca artikel agar konten penuh dapat dibaca langsung).
 */

import { getAgeBadgeTheme } from '../config/theme-config.js';
import { buildCatalogUrl, resolveBannerHref } from '../services/url-service.js';
import { escapeHtml, formatDateId } from '../services/catalog-service.js';

export function renderBanners(container, banners = []) {
  if (!container) return;
  if (!banners || banners.length === 0) {
    container.hidden = true;
    container.innerHTML = '';
    return;
  }

  const visibleBanners = banners.slice(0, 2);
  container.hidden = false;
  container.innerHTML = `
    <div class="container">
      <div class="banner-grid${visibleBanners.length === 1 ? ' banner-grid--single' : ''}">
        ${visibleBanners
          .map((banner, idx) => {
            const targetHref = resolveBannerHref(banner.cta_url);
            const isExternal = targetHref.startsWith('http://') || targetHref.startsWith('https://');
            const accentClass = idx % 2 === 0 ? 'promo-banner--mint' : 'promo-banner--blue';
            return `
              <div class="promo-banner ${accentClass}">
                <div class="promo-banner__copy">
                  <span class="promo-banner__eyebrow">Rekomendasi Pilihan</span>
                  <h2 class="promo-banner__title">${escapeHtml(banner.title)}</h2>
                  ${
                    banner.subtitle
                      ? `<p class="promo-banner__subtitle">${escapeHtml(banner.subtitle)}</p>`
                      : ''
                  }
                </div>
                <a
                  class="btn-pill btn-pill--primary btn-pill--sm"
                  href="${escapeHtml(targetHref)}"
                  ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
                >
                  ${escapeHtml(banner.cta_label || 'Lihat Kurasi')} &rarr;
                </a>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

export function renderTaxonomyPreview(container, categories = [], skills = []) {
  if (!container) return;

  if (categories.length === 0 && skills.length === 0) {
    container.innerHTML = `
      <div class="empty-state" role="status">
        <h3 class="empty-state__title">Kategori &amp; Fokus Stimulasi Sedang Disiapkan</h3>
        <p class="empty-state__text">
          Daftar kategori mainan dan fokus keterampilan akan segera tersedia di sini.
        </p>
      </div>
    `;
    return;
  }

  const categoryCards = categories
    .map(
      (cat) => `
      <a class="taxonomy-card" href="${buildCatalogUrl({ category: cat.slug || cat.category_id })}">
        <div class="taxonomy-card__top">
          <span class="taxonomy-card__name">${escapeHtml(cat.name)}</span>
          <span class="taxonomy-card__count">${cat.product_count || 0} item</span>
        </div>
        ${cat.description ? `<span class="taxonomy-card__desc">${escapeHtml(cat.description)}</span>` : ''}
      </a>
    `
    )
    .join('');

  const skillsChips =
    skills.length > 0
      ? `
        <div class="skills-shelf">
          <h3 class="skills-shelf__title">Atau pilih berdasarkan fokus stimulasi keterampilan:</h3>
          <div class="skills-shelf__chips">
            ${skills
              .map(
                (skill) => `
                  <a
                    class="skill-pill-link"
                    href="${buildCatalogUrl({ skill: skill.slug || skill.skill_id })}"
                    title="${escapeHtml(skill.description || skill.name)}"
                  >
                    ${escapeHtml(skill.name)}
                  </a>
                `
              )
              .join('')}
          </div>
        </div>
      `
      : '';

  container.innerHTML = `
    <div class="taxonomy-grid">${categoryCards}</div>
    ${skillsChips}
  `;
}

function ensureArticleModal() {
  let modal = document.getElementById('article-reader-modal');
  if (modal) return modal;

  modal = document.createElement('dialog');
  modal.id = 'article-reader-modal';
  modal.className = 'article-modal';
  modal.innerHTML = `
    <div class="article-modal__card">
      <div class="article-modal__header">
        <div class="article-modal__meta" id="article-modal-meta"></div>
        <button type="button" class="btn-pill btn-pill--secondary btn-pill--sm" id="article-modal-close">
          Tutup
        </button>
      </div>
      <h2 class="article-modal__title" id="article-modal-title"></h2>
      <p class="article-modal__excerpt" id="article-modal-excerpt"></p>
      <div class="article-modal__content" id="article-modal-content"></div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeBtn = modal.querySelector('#article-modal-close');
  closeBtn?.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });

  return modal;
}

export function renderArticlesSection(container, articles = []) {
  if (!container) return;

  if (!articles || articles.length === 0) {
    container.innerHTML = `
      <div class="empty-state" role="status">
        <h3 class="empty-state__title">Panduan Orang Tua Segera Hadir</h3>
        <p class="empty-state__text">
          Artikel panduan memilih mainan sesuai tahap perkembangan anak akan segera tersedia.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="article-grid">
      ${articles
        .map((article) => {
          const ageCode = article.ageGroup?.tier_code || article.ageGroup?.code;
          const badgeTheme = getAgeBadgeTheme(ageCode);
          const categoryLabel = article.category?.name || article.category_name || 'Panduan';
          const dateLabel = formatDateId(article.published_at);

          return `
            <article class="article-card" id="artikel-${escapeHtml(article.slug)}">
              <div class="article-card__body">
                <div class="article-card__meta">
                  <span class="status-pill status-pill--accent">${escapeHtml(categoryLabel)}</span>
                  ${
                    ageCode
                      ? `<span class="age-badge ${badgeTheme.tierClass}">Usia ${escapeHtml(ageCode)}</span>`
                      : dateLabel
                        ? `<span class="article-card__date">${escapeHtml(dateLabel)}</span>`
                        : ''
                  }
                </div>

                <h3 class="article-card__title">${escapeHtml(article.title)}</h3>

                ${
                  article.excerpt
                    ? `<p class="article-card__excerpt">${escapeHtml(article.excerpt)}</p>`
                    : ''
                }

                <div class="article-card__actions">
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
                      : `<button
                          type="button"
                          class="article-card__link article-card__btn"
                          data-open-article="${escapeHtml(article.article_id)}"
                        >
                          Baca Panduan &rarr;
                        </button>`
                  }
                </div>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  const articleById = new Map(articles.map((a) => [a.article_id, a]));
  container.querySelectorAll('[data-open-article]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const article = articleById.get(btn.dataset.openArticle);
      if (!article) return;

      const modal = ensureArticleModal();
      const metaEl = modal.querySelector('#article-modal-meta');
      const titleEl = modal.querySelector('#article-modal-title');
      const excerptEl = modal.querySelector('#article-modal-excerpt');
      const contentEl = modal.querySelector('#article-modal-content');

      const categoryLabel = article.category?.name || article.category_name || 'Panduan Orang Tua';
      const dateLabel = formatDateId(article.published_at);

      if (metaEl) {
        metaEl.innerHTML = `
          <span class="status-pill status-pill--accent">${escapeHtml(categoryLabel)}</span>
          ${dateLabel ? `<span class="article-card__date">${escapeHtml(dateLabel)}</span>` : ''}
        `;
      }
      if (titleEl) titleEl.textContent = article.title;
      if (excerptEl) excerptEl.textContent = article.excerpt || '';
      if (contentEl) {
        contentEl.textContent =
          article.content || 'Konten lengkap panduan akan segera diperbarui.';
      }

      if (typeof modal.showModal === 'function') {
        modal.showModal();
      } else {
        modal.setAttribute('open', 'true');
      }
    });
  });
}

export function renderErrorNotice(container, error) {
  if (!container) return;
  // Jangan tampilkan banner error teknis bila data fallback sudah tersedia.
  if (!error) {
    container.hidden = true;
    container.innerHTML = '';
    return;
  }

  container.hidden = true;
  container.innerHTML = '';
}
