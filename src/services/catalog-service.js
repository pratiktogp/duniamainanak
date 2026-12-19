/**
 * Service katalog: menggabungkan hasil data & relasi produk, kategori, usia,
 * keterampilan, artikel, banner, serta utilitas pencarian, filter, dan pengurutan.
 */

import { APP_CONFIG } from '../config/app-config.js';
import { HERO_AGE_TIERS, INITIAL_DATASET } from '../data/initial-state.js';
import { fetchSpreadsheetDataset } from './api-client.js';

let cachedStore = null;

function buildRelationalDataset(dataset) {
  const categories = [...(dataset.categories || [])]
    .filter((item) => item.is_active !== false && item.category_id)
    .sort((a, b) => a.sort_order - b.sort_order);

  const ageGroups = [...(dataset.ageGroups || [])]
    .filter((item) => item.is_active !== false && item.age_group_id)
    .sort((a, b) => a.sort_order - b.sort_order);

  const skills = [...(dataset.skills || [])]
    .filter((item) => item.is_active !== false && item.skill_id)
    .sort((a, b) => a.sort_order - b.sort_order);

  const categoryMap = new Map(categories.map((c) => [c.category_id, c]));
  const ageGroupMap = new Map(ageGroups.map((a) => [a.age_group_id, a]));
  const skillMap = new Map(skills.map((s) => [s.skill_id, s]));

  const skillsByProductId = new Map();
  for (const rel of dataset.productSkills || []) {
    if (!rel.product_id || !rel.skill_id) continue;
    const skillObj = skillMap.get(rel.skill_id);
    if (!skillObj) continue;
    if (!skillsByProductId.has(rel.product_id)) {
      skillsByProductId.set(rel.product_id, []);
    }
    skillsByProductId.get(rel.product_id).push(skillObj);
  }

  const products = [...(dataset.products || [])]
    .filter((p) => p.is_active !== false && p.product_id && p.title)
    .map((product) => ({
      ...product,
      category: categoryMap.get(product.category_id) || null,
      ageGroup: ageGroupMap.get(product.age_group_id) || null,
      skills: skillsByProductId.get(product.product_id) || [],
    }))
    .sort((a, b) => a.sort_order - b.sort_order);

  // Hitung jumlah produk per kategori & per blok usia bertingkat (0+, 1+, 3+)
  const productCountByCategory = new Map();
  const productCountByTier = new Map();

  for (const product of products) {
    if (product.category_id) {
      productCountByCategory.set(
        product.category_id,
        (productCountByCategory.get(product.category_id) || 0) + 1
      );
    }
    const tierSlug = product.ageGroup?.tier_slug;
    if (tierSlug) {
      productCountByTier.set(tierSlug, (productCountByTier.get(tierSlug) || 0) + 1);
    }
  }

  const enrichedCategories = categories.map((cat) => ({
    ...cat,
    product_count: productCountByCategory.get(cat.category_id) || 0,
  }));

  const ageTiers = HERO_AGE_TIERS.map((tier) => ({
    ...tier,
    product_count: productCountByTier.get(tier.slug) || 0,
    groups: ageGroups.filter((ag) => ag.tier_slug === tier.slug),
  }));

  const articles = [...(dataset.articles || [])]
    .filter((a) => a.is_published !== false && a.article_id && a.title)
    .map((article) => ({
      ...article,
      ageGroup: ageGroupMap.get(article.age_group_id) || null,
      category:
        categoryMap.get(article.category_id) ||
        categories.find(
          (c) => c.name.toLowerCase() === String(article.category_name || '').toLowerCase()
        ) ||
        null,
    }))
    .sort((a, b) => String(b.published_at).localeCompare(String(a.published_at)));

  const banners = [...(dataset.banners || [])]
    .filter((b) => b.is_active !== false && b.banner_id && b.title)
    .sort((a, b) => a.sort_order - b.sort_order);

  const settings = {
    ...INITIAL_DATASET.settings,
    ...(dataset.settings || {}),
  };

  if (settings.site_title && /tumbuh\s*cerdas/i.test(settings.site_title)) {
    settings.site_title = APP_CONFIG.SITE_NAME;
  }
  if (settings.site_name && /tumbuh\s*cerdas/i.test(settings.site_name)) {
    settings.site_name = APP_CONFIG.SITE_NAME;
  }

  return {
    products,
    categories: enrichedCategories,
    ageGroups,
    ageTiers,
    skills,
    productSkills: dataset.productSkills || [],
    articles,
    banners,
    settings,
  };
}

export async function loadCatalogData(options = {}) {
  if (cachedStore && !options.forceRefresh) {
    return cachedStore;
  }

  const result = await fetchSpreadsheetDataset(options);
  const rawDataset = result.data || INITIAL_DATASET;
  const dataset = buildRelationalDataset(rawDataset);

  cachedStore = {
    connectionStatus: result.status,
    source: result.source,
    updatedAt: result.updatedAt || null,
    error: result.data ? null : result.error,
    ...dataset,
  };

  return cachedStore;
}

export function filterAndSortProducts(products = [], filters = {}) {
  const query = String(filters.q || '').trim().toLowerCase();
  const ageParam = String(filters.age || '').trim().toLowerCase();
  const categorySlug = String(filters.category || '').trim().toLowerCase();
  const skillSlug = String(filters.skill || '').trim().toLowerCase();
  const sortBy = String(filters.sort || 'featured').trim().toLowerCase();

  let list = products.filter((product) => {
    if (ageParam) {
      const ag = product.ageGroup;
      const matchesAge =
        ag &&
        (ag.tier_slug.toLowerCase() === ageParam ||
          ag.tier_code.toLowerCase() === ageParam ||
          ag.slug.toLowerCase() === ageParam ||
          ag.code.toLowerCase() === ageParam ||
          ag.age_group_id.toLowerCase() === ageParam);
      if (!matchesAge) return false;
    }

    if (categorySlug) {
      const cat = product.category;
      const matchesCat =
        cat &&
        (cat.slug.toLowerCase() === categorySlug ||
          cat.category_id.toLowerCase() === categorySlug);
      if (!matchesCat) return false;
    }

    if (skillSlug) {
      const matchesSkill = (product.skills || []).some(
        (s) =>
          s.slug.toLowerCase() === skillSlug ||
          s.skill_id.toLowerCase() === skillSlug
      );
      if (!matchesSkill) return false;
    }

    if (query) {
      const searchable = [
        product.title,
        product.short_description,
        product.price_note,
        product.merchant_name,
        product.category?.name,
        product.ageGroup?.label,
        product.ageGroup?.tier_code,
        ...(product.skills || []).map((s) => s.name),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    return true;
  });

  list = [...list];
  switch (sortBy) {
    case 'price-asc':
      list.sort((a, b) => (a.price || Number.MAX_SAFE_INTEGER) - (b.price || Number.MAX_SAFE_INTEGER));
      break;
    case 'price-desc':
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
      break;
    case 'name-asc':
      list.sort((a, b) => a.title.localeCompare(b.title, 'id'));
      break;
    case 'featured':
    default:
      list.sort((a, b) => {
        if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
        return a.sort_order - b.sort_order;
      });
      break;
  }

  return list;
}

export function formatRupiah(amount) {
  if (!Number.isFinite(amount) || amount <= 0) return 'Cek harga di Shopee';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateId(dateStr = '') {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
