/**
 * Komponen Kartu Produk putih radius 16px dengan badge usia pastel
 * dan tautan afiliasi Shopee yang aman.
 */

import { getAgeBadgeTheme } from '../config/theme-config.js';
import { escapeHtml, formatRupiah } from '../services/catalog-service.js';

function isSafeHttpUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function createProductCardMarkup(product) {
  const ageGroup = product.ageGroup;
  const ageCode = ageGroup?.code || '';
  const ageTheme = getAgeBadgeTheme(ageCode || ageGroup?.slug);
  const categoryName = product.category?.name || '';
  const skills = (product.skills || []).slice(0, 3);

  const hasImage = isSafeHttpUrl(product.image_url);
  const hasAffiliateLink = isSafeHttpUrl(product.affiliate_url);
  const showOriginalPrice =
    product.original_price > 0 && product.price > 0 && product.original_price > product.price;

  return `
    <article class="product-card" data-product-id="${escapeHtml(product.product_id)}">
      <div class="product-card__media">
        ${
          hasImage
            ? `<img
                class="product-card__img"
                src="${escapeHtml(product.image_url)}"
                alt="${escapeHtml(product.title)}"
                loading="lazy"
                decoding="async"
              />`
            : `<div class="product-card__img-fallback" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="4"></rect>
                  <circle cx="9" cy="9" r="2"></circle>
                  <path d="m21 15-4.5-4.5a2 2 0 0 0-2.8 0L6 18"></path>
                </svg>
                <span>Foto dari Spreadsheet</span>
              </div>`
        }

        <div class="product-card__badges">
          ${
            ageCode
              ? `<span class="age-badge ${ageTheme.tierClass}">Usia ${escapeHtml(ageCode)}</span>`
              : '<span></span>'
          }
          ${
            product.badge_label
              ? `<span class="product-card__tag">${escapeHtml(product.badge_label)}</span>`
              : ''
          }
        </div>
      </div>

      <div class="product-card__body">
        <div class="product-card__meta">
          <span class="product-card__category">${escapeHtml(categoryName || 'Kurasi Edukatif')}</span>
          ${
            product.rating > 0
              ? `<span class="product-card__rating" aria-label="Rating ${escapeHtml(product.rating)} dari 5">
                  &#9733; ${escapeHtml(product.rating.toFixed(1))}
                </span>`
              : ''
          }
        </div>

        <h3 class="product-card__title">${escapeHtml(product.title)}</h3>

        ${
          product.short_description
            ? `<p class="product-card__desc">${escapeHtml(product.short_description)}</p>`
            : ''
        }

        ${
          skills.length > 0
            ? `<div class="product-card__skills" aria-label="Stimulasi keterampilan">
                ${skills
                  .map((skill) => `<span class="skill-chip">${escapeHtml(skill.name)}</span>`)
                  .join('')}
              </div>`
            : ''
        }

        <div class="product-card__footer">
          <div class="product-card__pricing">
            ${
              showOriginalPrice
                ? `<span class="product-card__original-price">${escapeHtml(
                    formatRupiah(product.original_price)
                  )}</span>`
                : ''
            }
            <span class="product-card__price">${escapeHtml(formatRupiah(product.price))}</span>
          </div>

          ${
            hasAffiliateLink
              ? `<a
                  class="btn-pill btn-pill--primary btn-pill--sm"
                  href="${escapeHtml(product.affiliate_url)}"
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                >
                  Lihat di Shopee
                </a>`
              : `<span class="status-pill">Tautan menyusul</span>`
          }
        </div>
      </div>
    </article>
  `;
}

export function renderProductGrid(container, products = []) {
  if (!container) return;
  container.innerHTML = products.map(createProductCardMarkup).join('');
}
