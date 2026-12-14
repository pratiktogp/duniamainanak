/**
 * Komponen Kartu Produk putih radius 16px dengan badge usia pastel,
 * tampilan harga kisaran, chip keterampilan, dan tombol Shopee yang aman.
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

function getCategoryIllustrationSvg(iconKey = '') {
  switch (iconKey) {
    case 'running':
      return `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16c3.5-5 14.5-5 18 0"/><path d="M5 18.5c3.5-3.2 10.5-3.2 14 0"/><circle cx="12" cy="8" r="2.5"/></svg>`;
    case 'sparkles':
      return `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"/><circle cx="18.5" cy="16.5" r="2"/><circle cx="6" cy="17.5" r="1.5"/></svg>`;
    case 'book-open':
      return `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14a1.5 1.5 0 0 0-1.5-1.5H4.5A2.5 2.5 0 0 0 2 20V5.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14a1.5 1.5 0 0 1 1.5-1.5h6A2.5 2.5 0 0 1 22 20V5.5z"/></svg>`;
    default:
      return `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="12" width="7" height="8" rx="1.8"/><rect x="10" y="8" width="7" height="12" rx="1.8"/><rect x="14" y="4" width="7" height="16" rx="1.8"/></svg>`;
  }
}

export function createProductCardMarkup(product) {
  const ageGroup = product.ageGroup;
  const ageTierCode = ageGroup?.tier_code || ageGroup?.code || '';
  const ageLabel = ageGroup?.label || (ageTierCode ? `Usia ${ageTierCode}` : '');
  const ageTheme = getAgeBadgeTheme(ageTierCode || ageGroup?.tier_slug);
  const categoryName = product.category?.name || 'Kurasi Edukatif';
  const categoryIcon = product.category?.icon || '';
  const skills = (product.skills || []).slice(0, 3);

  const hasImage = isSafeHttpUrl(product.image_url);
  const hasAffiliateLink = isSafeHttpUrl(product.affiliate_url);
  const showOriginalPrice =
    product.original_price > 0 && product.price > 0 && product.original_price > product.price;

  const priceDisplay = product.price_note || formatRupiah(product.price);
  const badgeTag = product.badge_label || (product.is_featured ? 'Pilihan Utama' : '');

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
            : `<div class="product-card__img-fallback product-card__img-fallback--${escapeHtml(
                ageTheme.tierClass
              )}" aria-hidden="true">
                <div class="product-card__fallback-badge">
                  ${getCategoryIllustrationSvg(categoryIcon)}
                </div>
                <span class="product-card__fallback-caption">${escapeHtml(categoryName)}</span>
              </div>`
        }

        <div class="product-card__badges">
          ${
            ageLabel
              ? `<span class="age-badge ${ageTheme.tierClass}">${escapeHtml(ageLabel)}</span>`
              : '<span></span>'
          }
          ${badgeTag ? `<span class="product-card__tag">${escapeHtml(badgeTag)}</span>` : ''}
        </div>
      </div>

      <div class="product-card__body">
        <div class="product-card__meta">
          <span class="product-card__category">${escapeHtml(categoryName)}</span>
          ${
            product.rating > 0
              ? `<span class="product-card__rating" aria-label="Rating ${escapeHtml(product.rating)} dari 5">
                  &#9733; ${escapeHtml(product.rating.toFixed(1))}
                </span>`
              : ageTierCode
                ? `<span class="product-card__tier-code">Tahap ${escapeHtml(ageTierCode)}</span>`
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
            <span class="product-card__price">${escapeHtml(priceDisplay)}</span>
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
              : `<span class="btn-pill btn-pill--muted btn-pill--sm" aria-disabled="true">
                  Link Segera Hadir
                </span>`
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
