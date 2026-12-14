/**
 * Komponen Hero Kuning Cerah (#ffcf3f) dengan Blok Usia Bertingkat (0+, 1+, 3+).
 */

import { buildCatalogUrl } from '../services/url-service.js';
import { escapeHtml } from '../services/catalog-service.js';

export function renderHeroSection(container, options = {}) {
  if (!container) return;

  const settings = options.settings || {};
  const ageGroups = (options.ageGroups || []).slice(0, 3);
  const catalogUrl = buildCatalogUrl();

  const subtitle =
    settings.hero_subtitle ||
    'Kurasi mainan edukatif Shopee yang dikelompokkan berdasarkan tahap usia dan stimulasi tumbuh kembang anak agar orang tua lebih tenang memilih.';

  const stepClasses = [
    'age-tier-block--step-1',
    'age-tier-block--step-2',
    'age-tier-block--step-3',
  ];

  const blocksMarkup = ageGroups
    .map((age, index) => {
      const stepClass = stepClasses[index] || 'age-tier-block--step-3';
      const href = buildCatalogUrl({ age: age.slug || age.code });
      return `
        <a
          class="age-tier-block ${stepClass}"
          href="${href}"
          id="hero-age-block-${escapeHtml(age.slug || String(index))}"
          aria-label="Lihat katalog usia ${escapeHtml(age.code)} (${escapeHtml(age.age_range || age.label)})"
        >
          <div>
            <div class="age-tier-block__top">
              <span class="age-tier-block__code">${escapeHtml(age.code)}</span>
              ${
                age.age_range
                  ? `<span class="age-tier-block__range">${escapeHtml(age.age_range)}</span>`
                  : ''
              }
            </div>
            <div class="age-tier-block__body">
              <h2 class="age-tier-block__label">${escapeHtml(age.label)}</h2>
              <p class="age-tier-block__focus">${escapeHtml(age.focus || age.description || '')}</p>
            </div>
          </div>

          <span class="age-tier-block__cta">
            <span>Pilih Usia ${escapeHtml(age.code)}</span>
            <span aria-hidden="true">&rarr;</span>
          </span>
        </a>
      `;
    })
    .join('');

  container.className = 'hero';
  container.innerHTML = `
    <div class="container">
      <div class="hero__grid">
        <div class="hero__content">
          <h1 class="hero__title">
            Mainan Edukatif <span class="hero__title-accent">Tepat Usia</span> untuk Tumbuh Kembang Anak
          </h1>
          <p class="hero__subtitle">${escapeHtml(subtitle)}</p>

          <div class="hero__actions">
            <a class="btn-pill btn-pill--primary" id="hero-explore-btn" href="${catalogUrl}">
              Buka Katalog Utama
            </a>
            <a class="btn-pill btn-pill--secondary" id="hero-pillars-btn" href="#cara-kurasi">
              Cara Kami Mengurasi
            </a>
          </div>

          <ul class="hero__trust-list" aria-label="Keunggulan kurasi TumbuhCerdas">
            <li class="hero__trust-item">
              <span class="hero__trust-dot" aria-hidden="true"></span>
              <span>Terstruktur 3 Tahap Usia (0+, 1+, 3+)</span>
            </li>
            <li class="hero__trust-item">
              <span class="hero__trust-dot" aria-hidden="true"></span>
              <span>Tautan Langsung ke Shopee</span>
            </li>
          </ul>
        </div>

        <div class="age-tiers" aria-label="Pilih katalog berdasarkan tahap usia">
          ${blocksMarkup}
        </div>
      </div>
    </div>
  `;
}
