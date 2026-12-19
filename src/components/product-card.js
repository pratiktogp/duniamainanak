/**
 * Komponen Kartu Produk minimalis dengan rasio gambar 4:3, badge usia lembut,
 * deskripsi ringkas, chip stimulasi, harga, dan tombol tautan Shopee.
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

function getCategoryIconSvg(iconKey = '') {
  switch (iconKey) {
    case 'running':
      return `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16c3.5-5 12.5-5 16 0"/><path d="M6 19c3-2.6 9-2.6 12 0"/><circle cx="12" cy="8" r="2.2"/></svg>`;
    case 'sparkles':
      return `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l1.6 3.9 3.9 1.6-3.9 1.6L12 14.5l-1.6-3.9L6.5 9l3.9-1.6L12 3.5z"/><circle cx="18" cy="16.5" r="1.6"/><circle cx="6.5" cy="17.5" r="1.2"/></svg>`;
    case 'book-open':
      return `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h5a2 2 0 0 1 2 2v14a1.5 1.5 0 0 0-1.5-1.5H5A2.5 2.5 0 0 0 2.5 20V5.5z"/><path d="M21.5 5.5A2.5 2.5 0 0 0 19 3h-5a2 2 0 0 0-2 2v14a1.5 1.5 0 0 1 1.5-1.5H19a2.5 2.5 0 0 1 2.5 2.5V5.5z"/></svg>`;
    case 'brain':
      return `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><path d="M9 12h6M12 9v6"/></svg>`;
    case 'palette':
      return `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="9.5" cy="9.5" r="1"/><circle cx="14.5" cy="9.5" r="1"/><circle cx="15" cy="14" r="1"/></svg>`;
    default:
      return `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17a7 7 0 0 1 14 0"/><path d="M8.5 17a3.5 3.5 0 0 1 7 0"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`;
  }
}

function createPlaceholderMarkup(categoryIcon, categoryName, hidden = false) {
  return `
    <div class="product-card__placeholder"${hidden ? ' hidden' : ''} aria-hidden="true">
      <div class="product-card__placeholder-icon">
        ${getCategoryIconSvg(categoryIcon)}
      </div>
      <span class="product-card__placeholder-label">${escapeHtml(categoryName)}</span>
    </div>
  `;
}

export function createProductCardMarkup(product) {
  const ageGroup = product.ageGroup;
  const ageTierCode = ageGroup?.tier_code || ageGroup?.code || '';
  const ageLabel = ageGroup?.label || (ageTierCode ? `Usia ${ageTierCode}` : '');
  const ageTheme = getAgeBadgeTheme(ageTierCode || ageGroup?.tier_slug);
  const categoryName = product.category?.name || 'Mainan Edukatif';
  const categoryIcon = product.category?.icon || '';
  const skills = (product.skills || []).slice(0, 2);

  const hasImage = isSafeHttpUrl(product.image_url);
  const hasAffiliateLink = isSafeHttpUrl(product.affiliate_url);
  const priceDisplay = product.price_note || formatRupiah(product.price);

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
              />
              ${createPlaceholderMarkup(categoryIcon, categoryName, true)}`
            : createPlaceholderMarkup(categoryIcon, categoryName, false)
        }
      </div>

      <div class="product-card__body">
        <div class="product-card__meta">
          ${
            ageLabel
              ? `<span class="age-badge ${escapeHtml(ageTheme.tierClass)}">${escapeHtml(ageLabel)}</span>`
              : ''
          }
          <span class="product-card__category">${escapeHtml(categoryName)}</span>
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
          <span class="product-card__price">${escapeHtml(priceDisplay)}</span>

          ${
            hasAffiliateLink
              ? `<a
                  class="cta-btn"
                  href="${escapeHtml(product.affiliate_url)}"
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                >
                  Lihat di Shopee <span aria-hidden="true">&#8599;</span>
                </a>`
              : `<span class="cta-muted" aria-disabled="true">Segera hadir</span>`
          }
        </div>
      </div>
    </article>
  `;
}

export function renderProductGrid(container, products = []) {
  if (!container) return;
  container.innerHTML = products.map(createProductCardMarkup).join('');

  container.querySelectorAll('.product-card__img').forEach((img) => {
    img.addEventListener(
      'error',
      () => {
        img.hidden = true;
        const placeholder = img.nextElementSibling;
        if (placeholder && placeholder.classList.contains('product-card__placeholder')) {
          placeholder.hidden = false;
        }
      },
      { once: true }
    );
  });
}
