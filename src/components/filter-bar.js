/**
 * Komponen Filter Bar interaktif untuk halaman katalog:
 * - Pencarian kata kunci
 * - Filter kategori (dari sheet CATEGORIES)
 * - Filter keterampilan (dari sheet SKILLS)
 * - Pengurutan produk
 * - Pill cepat kelompok usia bertingkat (0+, 1+, 3+) dengan warna pastel
 */

import { escapeHtml } from '../services/catalog-service.js';

function getAgePillModifier(codeOrSlug = '') {
  const value = String(codeOrSlug).toLowerCase();
  if (value.startsWith('0')) return 'age-pill-btn--0';
  if (value.startsWith('1')) return 'age-pill-btn--1';
  if (value.startsWith('3')) return 'age-pill-btn--3';
  return '';
}

export function renderFilterBar(container, options = {}) {
  if (!container) return;

  const {
    ageGroups = [],
    categories = [],
    skills = [],
    filters = {},
    onFilterChange = () => {},
    onReset = () => {},
  } = options;

  const activeAge = String(filters.age || '').toLowerCase();
  const hasAnyFilter = Boolean(
    filters.q ||
      filters.age ||
      filters.category ||
      filters.skill ||
      (filters.sort && filters.sort !== 'featured')
  );

  const categoryOptions = categories
    .map(
      (cat) =>
        `<option value="${escapeHtml(cat.slug || cat.category_id)}" ${
          filters.category === (cat.slug || cat.category_id) ? 'selected' : ''
        }>${escapeHtml(cat.name)}</option>`
    )
    .join('');

  const skillOptions = skills
    .map(
      (skill) =>
        `<option value="${escapeHtml(skill.slug || skill.skill_id)}" ${
          filters.skill === (skill.slug || skill.skill_id) ? 'selected' : ''
        }>${escapeHtml(skill.name)}</option>`
    )
    .join('');

  const agePillsMarkup = ageGroups
    .map((age) => {
      const slug = age.slug || age.code;
      const isSelected = activeAge === slug.toLowerCase() || activeAge === age.code.toLowerCase();
      const modifier = getAgePillModifier(age.code || slug);
      return `
        <button
          type="button"
          class="age-pill-btn ${modifier}${isSelected ? ' is-active' : ''}"
          data-age-filter="${escapeHtml(slug)}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          Usia ${escapeHtml(age.code)}
          ${age.age_range ? `<span>(${escapeHtml(age.age_range)})</span>` : ''}
        </button>
      `;
    })
    .join('');

  container.className = 'filter-panel';
  container.innerHTML = `
    <div class="filter-panel__top">
      <div class="filter-field">
        <label class="filter-field__label" for="catalog-search-input">Cari Mainan atau Stimulasi</label>
        <input
          type="search"
          id="catalog-search-input"
          class="filter-input"
          placeholder="Contoh: balok kayu, sensorik, motorik..."
          value="${escapeHtml(filters.q || '')}"
          autocomplete="off"
        />
      </div>

      <div class="filter-field">
        <label class="filter-field__label" for="catalog-category-select">Kategori (CATEGORIES)</label>
        <select id="catalog-category-select" class="filter-select">
          <option value="">${categories.length > 0 ? 'Semua Kategori' : 'Semua Kategori (Menunggu Sheet)'}</option>
          ${categoryOptions}
        </select>
      </div>

      <div class="filter-field">
        <label class="filter-field__label" for="catalog-skill-select">Keterampilan (SKILLS)</label>
        <select id="catalog-skill-select" class="filter-select">
          <option value="">${skills.length > 0 ? 'Semua Keterampilan' : 'Semua Keterampilan (Menunggu Sheet)'}</option>
          ${skillOptions}
        </select>
      </div>

      <div class="filter-field">
        <label class="filter-field__label" for="catalog-sort-select">Urutkan</label>
        <select id="catalog-sort-select" class="filter-select">
          <option value="featured" ${filters.sort === 'featured' ? 'selected' : ''}>Pilihan Utama</option>
          <option value="price-asc" ${filters.sort === 'price-asc' ? 'selected' : ''}>Harga Terendah</option>
          <option value="price-desc" ${filters.sort === 'price-desc' ? 'selected' : ''}>Harga Tertinggi</option>
          <option value="rating-desc" ${filters.sort === 'rating-desc' ? 'selected' : ''}>Rating Tertinggi</option>
          <option value="newest" ${filters.sort === 'newest' ? 'selected' : ''}>Terbaru Diperbarui</option>
        </select>
      </div>
    </div>

    <div class="filter-panel__bottom">
      <div class="age-filter-pills" role="group" aria-label="Filter tahap usia">
        <button
          type="button"
          class="age-pill-btn${!activeAge ? ' is-active' : ''}"
          data-age-filter=""
          aria-pressed="${!activeAge ? 'true' : 'false'}"
        >
          Semua Usia
        </button>
        ${agePillsMarkup}
      </div>

      ${
        hasAnyFilter
          ? `<button type="button" class="btn-pill btn-pill--secondary btn-pill--sm" id="catalog-reset-btn">
              Reset Filter
            </button>`
          : ''
      }
    </div>
  `;

  const searchInput = container.querySelector('#catalog-search-input');
  const categorySelect = container.querySelector('#catalog-category-select');
  const skillSelect = container.querySelector('#catalog-skill-select');
  const sortSelect = container.querySelector('#catalog-sort-select');
  const resetBtn = container.querySelector('#catalog-reset-btn');
  const ageButtons = container.querySelectorAll('[data-age-filter]');

  let debounceTimer = null;
  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      window.clearTimeout(debounceTimer);
      const nextVal = event.target.value;
      debounceTimer = window.setTimeout(() => {
        onFilterChange({ q: nextVal });
      }, 180);
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', (event) => {
      onFilterChange({ category: event.target.value });
    });
  }

  if (skillSelect) {
    skillSelect.addEventListener('change', (event) => {
      onFilterChange({ skill: event.target.value });
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (event) => {
      onFilterChange({ sort: event.target.value });
    });
  }

  ageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      onFilterChange({ age: btn.dataset.ageFilter || '' });
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => onReset());
  }
}
