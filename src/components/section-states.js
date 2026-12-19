/**
 * Komponen Panduan Singkat (artikel minimalis 2 kolom + modal baca).
 */

import { escapeHtml, formatDateId } from '../services/catalog-service.js';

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
        <button type="button" class="article-modal__close" id="article-modal-close" aria-label="Tutup panduan">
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
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div class="guide-grid">
      ${articles
        .map((article) => {
          const categoryLabel = article.category?.name || article.category_name || 'Panduan';
          const dateLabel = formatDateId(article.published_at);

          return `
            <article class="guide-item" id="artikel-${escapeHtml(article.slug)}">
              <div class="guide-item__meta">
                <span>${escapeHtml(categoryLabel)}</span>
                ${dateLabel ? `<span aria-hidden="true">&middot;</span><span>${escapeHtml(dateLabel)}</span>` : ''}
              </div>
              <h3 class="guide-item__title">${escapeHtml(article.title)}</h3>
              ${
                article.excerpt
                  ? `<p class="guide-item__excerpt">${escapeHtml(article.excerpt)}</p>`
                  : ''
              }
              ${
                article.article_url
                  ? `<a
                      class="guide-item__link"
                      href="${escapeHtml(article.article_url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Baca panduan &rarr;
                    </a>`
                  : `<button
                      type="button"
                      class="guide-item__link"
                      data-open-article="${escapeHtml(article.article_id)}"
                    >
                      Baca panduan &rarr;
                    </button>`
              }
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

      const categoryLabel = article.category?.name || article.category_name || 'Panduan';
      const dateLabel = formatDateId(article.published_at);

      if (metaEl) {
        metaEl.innerHTML = `
          <span>${escapeHtml(categoryLabel)}</span>
          ${dateLabel ? `<span aria-hidden="true">&middot;</span><span>${escapeHtml(dateLabel)}</span>` : ''}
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
