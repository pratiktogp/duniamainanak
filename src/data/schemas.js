/**
 * Definisi skema & fungsi normalisasi untuk 8 sheet Google Spreadsheet TumbuhCerdas:
 * 1. PRODUCTS
 * 2. CATEGORIES
 * 3. AGE_GROUPS
 * 4. SKILLS
 * 5. PRODUCT_SKILLS
 * 6. ARTICLES
 * 7. BANNERS
 * 8. SETTINGS
 */

function toStringSafe(value, fallback = '') {
  if (value === null || value === undefined) return fallback;
  return String(value).trim();
}

function toNumberSafe(value, fallback = 0) {
  if (value === null || value === undefined || value === '') return fallback;
  const cleaned = typeof value === 'string' ? value.replace(/[^\d.-]/g, '') : value;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function toBooleanSafe(value, fallback = false) {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') {
    const lower = value.trim().toLowerCase();
    if (['true', '1', 'yes', 'ya', 'aktif', 'active'].includes(lower)) return true;
    if (['false', '0', 'no', 'tidak', 'nonaktif', 'inactive'].includes(lower)) return false;
  }
  return fallback;
}

export function normalizeProduct(raw = {}) {
  const status = toStringSafe(raw.status, 'active').toLowerCase();
  return {
    product_id: toStringSafe(raw.product_id || raw.id),
    slug: toStringSafe(raw.slug),
    title: toStringSafe(raw.title || raw.name),
    short_description: toStringSafe(raw.short_description || raw.description),
    category_id: toStringSafe(raw.category_id),
    age_group_id: toStringSafe(raw.age_group_id),
    price: toNumberSafe(raw.price, 0),
    original_price: toNumberSafe(raw.original_price, 0),
    image_url: toStringSafe(raw.image_url),
    affiliate_url: toStringSafe(raw.affiliate_url || raw.shopee_url),
    merchant_name: toStringSafe(raw.merchant_name || raw.shop_name),
    rating: toNumberSafe(raw.rating, 0),
    badge_label: toStringSafe(raw.badge_label),
    is_featured: toBooleanSafe(raw.is_featured, false),
    is_active: toBooleanSafe(raw.is_active, status === 'active' || status === 'published'),
    sort_order: toNumberSafe(raw.sort_order, 999),
    updated_at: toStringSafe(raw.updated_at),
  };
}

export function normalizeCategory(raw = {}) {
  return {
    category_id: toStringSafe(raw.category_id || raw.id),
    slug: toStringSafe(raw.slug),
    name: toStringSafe(raw.name),
    description: toStringSafe(raw.description),
    icon: toStringSafe(raw.icon),
    sort_order: toNumberSafe(raw.sort_order, 999),
    is_active: toBooleanSafe(raw.is_active, true),
  };
}

export function normalizeAgeGroup(raw = {}) {
  return {
    age_group_id: toStringSafe(raw.age_group_id || raw.id),
    code: toStringSafe(raw.code),
    slug: toStringSafe(raw.slug),
    label: toStringSafe(raw.label),
    age_range: toStringSafe(raw.age_range),
    focus: toStringSafe(raw.focus),
    description: toStringSafe(raw.description),
    badge_bg: toStringSafe(raw.badge_bg),
    min_months: toNumberSafe(raw.min_months, 0),
    max_months: raw.max_months === '' || raw.max_months === null || raw.max_months === undefined
      ? null
      : toNumberSafe(raw.max_months, 0),
    sort_order: toNumberSafe(raw.sort_order, 999),
    is_active: toBooleanSafe(raw.is_active, true),
  };
}

export function normalizeSkill(raw = {}) {
  return {
    skill_id: toStringSafe(raw.skill_id || raw.id),
    slug: toStringSafe(raw.slug),
    name: toStringSafe(raw.name),
    description: toStringSafe(raw.description),
    sort_order: toNumberSafe(raw.sort_order, 999),
    is_active: toBooleanSafe(raw.is_active, true),
  };
}

export function normalizeProductSkill(raw = {}) {
  return {
    product_id: toStringSafe(raw.product_id),
    skill_id: toStringSafe(raw.skill_id),
  };
}

export function normalizeArticle(raw = {}) {
  return {
    article_id: toStringSafe(raw.article_id || raw.id),
    slug: toStringSafe(raw.slug),
    title: toStringSafe(raw.title),
    excerpt: toStringSafe(raw.excerpt),
    age_group_id: toStringSafe(raw.age_group_id),
    category_id: toStringSafe(raw.category_id),
    cover_image_url: toStringSafe(raw.cover_image_url),
    article_url: toStringSafe(raw.article_url),
    read_time_minutes: toNumberSafe(raw.read_time_minutes, 0),
    published_at: toStringSafe(raw.published_at),
    is_published: toBooleanSafe(raw.is_published, true),
  };
}

export function normalizeBanner(raw = {}) {
  return {
    banner_id: toStringSafe(raw.banner_id || raw.id),
    placement: toStringSafe(raw.placement, 'home_top'),
    title: toStringSafe(raw.title),
    subtitle: toStringSafe(raw.subtitle),
    cta_label: toStringSafe(raw.cta_label),
    cta_url: toStringSafe(raw.cta_url),
    image_url: toStringSafe(raw.image_url),
    sort_order: toNumberSafe(raw.sort_order, 999),
    is_active: toBooleanSafe(raw.is_active, true),
  };
}

export function normalizeSettings(rawRows = []) {
  if (!Array.isArray(rawRows) && rawRows && typeof rawRows === 'object') {
    return { ...rawRows };
  }
  const map = {};
  for (const row of rawRows || []) {
    const key = toStringSafe(row.setting_key || row.key);
    if (key) {
      map[key] = toStringSafe(row.setting_value ?? row.value);
    }
  }
  return map;
}

export function normalizeDataset(rawPayload = {}) {
  return {
    products: (rawPayload.PRODUCTS || rawPayload.products || []).map(normalizeProduct),
    categories: (rawPayload.CATEGORIES || rawPayload.categories || []).map(normalizeCategory),
    ageGroups: (rawPayload.AGE_GROUPS || rawPayload.ageGroups || []).map(normalizeAgeGroup),
    skills: (rawPayload.SKILLS || rawPayload.skills || []).map(normalizeSkill),
    productSkills: (rawPayload.PRODUCT_SKILLS || rawPayload.productSkills || []).map(normalizeProductSkill),
    articles: (rawPayload.ARTICLES || rawPayload.articles || []).map(normalizeArticle),
    banners: (rawPayload.BANNERS || rawPayload.banners || []).map(normalizeBanner),
    settings: normalizeSettings(rawPayload.SETTINGS || rawPayload.settings || {}),
  };
}
