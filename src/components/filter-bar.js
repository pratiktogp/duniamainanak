/**
 * Komponen Filter Bar ringkas (tab usia + dropdown kategori, stimulasi, urutan).
 * Input pencarian berada statis di index.html agar fokus mengetik tidak pernah hilang.
 */

import { escapeHtml } from '../services/catalog-service.js';

function getAgeTabClass(codeOrSlug = '') {
  const value = String(codeOrSlug).toLowerCase();
  if (value.startsWith('0')) return 'age-tab--0';
  if (value.startsWith('1')) return 'age-tab--1';
  if (value.startsWith('3')) return 'age-tab--3';
  return '';
}

function getAgeTabLabel(age) {
  const code = age.code || '';
  if (age.age_range) {
    return `${code} (${age.age_range})`;
  }
  return code || age.label || '';
}

export function renderFilterBar(container, options = {}) {
  if (!container) return;

  const {
    ageTiers = [],
    categories = [],
    skills = [],
    filters = {},
    resultCount = 0,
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

  const ageTabsMarkup = ageTiers
    .map((age) => {
      const slug = age.slug || age.code;
      const isSelected =
        activeAge === slug.toLowerCase() || activeAge === String(age.code).toLowerCase();
      const modifier = getAgeTabClass(age.code || slug);
      return `
        <button
          type="button"
          class="age-tab ${modifier}${isSelected ? ' is-active' : ''}"
          data-age-filter="${escapeHtml(slug)}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          ${escapeHtml(getAgeTabLabel(age))}
        </button>
      `;
    })
    .join('');

  const categoryOptions = categories
    .map((cat) => {
      const value = cat.slug || cat.category_id;
      const selected =
        filters.category &&
        (filters.category.toLowerCase() === String(value).toLowerCase() ||
          filters.category.toLowerCase() === String(cat.category_id).toLowerCase());
      return `<option value="${escapeHtml(value)}"${selected ? ' selected' : ''}>${escapeHtml(
        cat.name
      )}</option>`;
    })
    .join('');

  const skillOptions = skills
    .map((skill) => {
      const value = skill.slug || skill.skill_id;
      const selected =
        filters.skill &&
        (filters.skill.toLowerCase() === String(value).toLowerCase() ||
          filters.skill.toLowerCase() === String(skill.skill_id).toLowerCase());
      return `<option value="${escapeHtml(value)}"${selected ? ' selected' : ''}>${escapeHtml(
        skill.name
      )}</option>`;
    })
    .join('');

  container.className = 'filter-bar';
  container.innerHTML = `
    <div class="filter-bar__ages" role="group" aria-label="Filter tahap usia">
      <button
        type="button"
        class="age-tab${!activeAge ? ' is-active' : ''}"
        data-age-filter=""
        aria-pressed="${!activeAge ? 'true' : 'false'}"
      >
        Semua
      </button>
      ${ageTabsMarkup}
    </div>

    <div class="filter-bar__controls">
      <div class="filter-bar__selects">
        <label class="sr-only" for="catalog-category-select">Kategori</label>
        <select id="catalog-category-select" class="filter-select" aria-label="Filter kategori">
          <option value="">Semua Kategori</option>
          ${categoryOptions}
        </select>

        <label class="sr-only" for="catalog-skill-select">Stimulasi</label>
        <select id="catalog-skill-select" class="filter-select" aria-label="Filter stimulasi">
          <option value="">Semua Stimulasi</option>
          ${skillOptions}
        </select>

        <label class="sr-only" for="catalog-sort-select">Urutkan</label>
        <select id="catalog-sort-select" class="filter-select" aria-label="Urutkan produk">
          <option value="featured"${filters.sort === 'featured' ? ' selected' : ''}>Pilihan</option>
          <option value="price-asc"${filters.sort === 'price-asc' ? ' selected' : ''}>Harga Terendah</option>
          <option value="price-desc"${filters.sort === 'price-desc' ? ' selected' : ''}>Harga Tertinggi</option>
          <option value="name-asc"${filters.sort === 'name-asc' ? ' selected' : ''}>Nama A–Z</option>
        </select>
      </div>

      <div class="filter-bar__meta">
        <span class="result-count" id="catalog-result-count">${resultCount} produk</span>
        ${
          hasAnyFilter
            ? '<button type="button" class="reset-link" id="catalog-reset-btn">Reset</button>'
            : ''
        }
      </div>
    </div>
  `;

  container.querySelectorAll('[data-age-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onFilterChange({ age: btn.dataset.ageFilter || '' });
    });
  });

  const categorySelect = container.querySelector('#catalog-category-select');
  const skillSelect = container.querySelector('#catalog-skill-select');
  const sortSelect = container.querySelector('#catalog-sort-select');
  const resetBtn = container.querySelector('#catalog-reset-btn');

  categorySelect?.addEventListener('change', (event) => {
    onFilterChange({ category: event.target.value });
  });

  skillSelect?.addEventListener('change', (event) => {
    onFilterChange({ skill: event.target.value });
  });

  sortSelect?.addEventListener('change', (event) => {
    onFilterChange({ sort: event.target.value });
  });

  resetBtn?.addEventListener('click', () => onReset());
}
