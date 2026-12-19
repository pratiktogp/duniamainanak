/**
 * Definisi skema & fungsi normalisasi untuk 8 sheet sumber data Dunia Main Anak.
 * Mendukung nama kolom aktual berbahasa Indonesia maupun alias bahasa Inggris.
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
    if (['true', '1', 'yes', 'ya', 'aktif', 'active', 'publish', 'published'].includes(lower)) {
      return true;
    }
    if (['false', '0', 'no', 'tidak', 'nonaktif', 'inactive', 'draft'].includes(lower)) {
      return false;
    }
  }
  return fallback;
}

function toSlug(text = '') {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[–—]/g, '-')
    .replace(/[^a-z0-9+]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Validasi URL HTTP/HTTPS yang layak pakai.
 * Placeholder seperti "[link removed]" otomatis dianggap kosong.
 */
export function normalizeUrl(value) {
  const str = toStringSafe(value);
  if (!str || str.toLowerCase() === '[link removed]') return '';
  if (str.startsWith('/') || str.startsWith('#')) return str;
  try {
    const parsed = new URL(str);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}

/**
 * Mengekstrak estimasi harga numerik terendah dari teks kisaran seperti
 * "Kisaran Rp35.000 - Rp55.000" agar fitur pengurutan harga tetap bekerja.
 */
function parsePriceFromNote(note = '') {
  const match = String(note).match(/(\d[\d.,]*)/);
  if (!match) return 0;
  const digits = match[1].replace(/[^\d]/g, '');
  const parsed = Number(digits);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function deriveAgeTier(minMonths = 0, codeHint = '') {
  const hint = String(codeHint).trim().toLowerCase();
  if (hint === '0+' || hint === '0-plus') return { code: '0+', slug: '0-plus', badgeBg: '#F3EDE2' };
  if (hint === '1+' || hint === '1-plus') return { code: '1+', slug: '1-plus', badgeBg: '#E8F2EC' };
  if (hint === '3+' || hint === '3-plus') return { code: '3+', slug: '3-plus', badgeBg: '#F8EAE5' };

  if (minMonths < 12) return { code: '0+', slug: '0-plus', badgeBg: '#F3EDE2' };
  if (minMonths < 36) return { code: '1+', slug: '1-plus', badgeBg: '#E8F2EC' };
  return { code: '3+', slug: '3-plus', badgeBg: '#F8EAE5' };
}

function isPublishedStatus(rawStatus, explicitActive) {
  if (explicitActive !== undefined && explicitActive !== '') {
    return toBooleanSafe(explicitActive, false);
  }
  const status = toStringSafe(rawStatus, 'publish').toLowerCase();
  return ['publish', 'published', 'active', 'aktif', 'true', '1'].includes(status);
}

export function normalizeProduct(raw = {}) {
  const priceNote = toStringSafe(raw.harga_catatan || raw.price_note);
  const rawPrice = toNumberSafe(raw.price ?? raw.harga, 0);
  const numericPrice = rawPrice > 0 ? rawPrice : parsePriceFromNote(priceNote);
  const status = toStringSafe(raw.status, 'publish').toLowerCase();

  return {
    product_id: toStringSafe(raw.product_id || raw.id),
    slug: toStringSafe(raw.slug) || toSlug(raw.nama || raw.title),
    title: toStringSafe(raw.nama || raw.title || raw.name),
    short_description: toStringSafe(raw.deskripsi || raw.short_description || raw.description),
    category_id: toStringSafe(raw.kategori_id || raw.category_id),
    age_group_id: toStringSafe(raw.age_id || raw.age_group_id),
    price: numericPrice,
    price_note: priceNote,
    original_price: toNumberSafe(raw.original_price, 0),
    image_url: normalizeUrl(raw.image_url || raw.gambar_url),
    affiliate_url: normalizeUrl(raw.shopee_url || raw.affiliate_url),
    merchant_name: toStringSafe(raw.merchant_name || raw.shop_name),
    rating: toNumberSafe(raw.rating, 0),
    badge_label: toStringSafe(raw.badge_label),
    is_featured: toBooleanSafe(raw.featured ?? raw.is_featured, false),
    status,
    is_active: isPublishedStatus(status, raw.is_active),
    sort_order: toNumberSafe(raw.urutan ?? raw.sort_order, 999),
    updated_at: toStringSafe(raw.updated_at),
  };
}

export function normalizeCategory(raw = {}) {
  const name = toStringSafe(raw.nama_kategori || raw.name);
  const status = toStringSafe(raw.status, 'publish').toLowerCase();
  return {
    category_id: toStringSafe(raw.category_id || raw.kategori_id || raw.id),
    slug: toStringSafe(raw.slug) || toSlug(name),
    name,
    description: toStringSafe(raw.deskripsi || raw.description),
    icon: toStringSafe(raw.icon),
    image_url: normalizeUrl(raw.image_url),
    status,
    sort_order: toNumberSafe(raw.urutan ?? raw.sort_order, 999),
    is_active: isPublishedStatus(status, raw.is_active),
  };
}

export function normalizeAgeGroup(raw = {}) {
  const label = toStringSafe(raw.nama_usia || raw.label);
  const minMonths = toNumberSafe(raw.usia_min ?? raw.min_months, 0);
  const maxMonthsRaw = raw.usia_max ?? raw.max_months;
  const maxMonths =
    maxMonthsRaw === '' || maxMonthsRaw === null || maxMonthsRaw === undefined
      ? null
      : toNumberSafe(maxMonthsRaw, 0);

  const tier = deriveAgeTier(minMonths, raw.code);
  const status = toStringSafe(raw.status, 'publish').toLowerCase();

  return {
    age_group_id: toStringSafe(raw.age_id || raw.age_group_id || raw.id),
    code: toStringSafe(raw.code) || tier.code,
    tier_code: tier.code,
    tier_slug: tier.slug,
    slug: toStringSafe(raw.slug) || toSlug(label || tier.slug),
    label,
    age_range: toStringSafe(raw.age_range) || label,
    focus: toStringSafe(raw.focus),
    description: toStringSafe(raw.deskripsi || raw.description),
    badge_bg: toStringSafe(raw.badge_bg) || tier.badgeBg,
    min_months: minMonths,
    max_months: maxMonths,
    status,
    sort_order: toNumberSafe(raw.urutan ?? raw.sort_order, 999),
    is_active: isPublishedStatus(status, raw.is_active),
  };
}

export function normalizeSkill(raw = {}) {
  const name = toStringSafe(raw.nama_skill || raw.name);
  const status = toStringSafe(raw.status, 'publish').toLowerCase();
  return {
    skill_id: toStringSafe(raw.skill_id || raw.id),
    slug: toStringSafe(raw.slug) || toSlug(name),
    name,
    description: toStringSafe(raw.deskripsi || raw.description),
    icon: toStringSafe(raw.icon),
    status,
    sort_order: toNumberSafe(raw.urutan ?? raw.sort_order, 999),
    is_active: isPublishedStatus(status, raw.is_active),
  };
}

export function normalizeProductSkill(raw = {}) {
  return {
    id: toStringSafe(raw.id),
    product_id: toStringSafe(raw.product_id),
    skill_id: toStringSafe(raw.skill_id),
  };
}

export function normalizeArticle(raw = {}) {
  const title = toStringSafe(raw.judul || raw.title);
  const status = toStringSafe(raw.status, 'publish').toLowerCase();
  return {
    article_id: toStringSafe(raw.article_id || raw.id),
    slug: toStringSafe(raw.slug) || toSlug(title),
    title,
    excerpt: toStringSafe(raw.excerpt),
    content: toStringSafe(raw.content),
    age_group_id: toStringSafe(raw.age_id || raw.age_group_id),
    category_id: toStringSafe(raw.category_id || raw.kategori_id),
    category_name: toStringSafe(raw.kategori || raw.category_name),
    cover_image_url: normalizeUrl(raw.image_url || raw.cover_image_url),
    article_url: normalizeUrl(raw.article_url),
    read_time_minutes: toNumberSafe(raw.read_time_minutes, 0),
    published_at: toStringSafe(raw.published_at),
    status,
    is_published: isPublishedStatus(status, raw.is_published),
  };
}

export function normalizeBanner(raw = {}) {
  const status = toStringSafe(raw.status, 'publish').toLowerCase();
  return {
    banner_id: toStringSafe(raw.banner_id || raw.id),
    placement: toStringSafe(raw.posisi || raw.placement, 'home_top'),
    title: toStringSafe(raw.judul || raw.title),
    subtitle: toStringSafe(raw.subtitle || raw.deskripsi),
    cta_label: toStringSafe(raw.cta_label, 'Lihat Kurasi'),
    cta_url: normalizeUrl(raw.link || raw.cta_url),
    image_url: normalizeUrl(raw.gambar_url || raw.image_url),
    status,
    sort_order: toNumberSafe(raw.urutan ?? raw.sort_order, 999),
    is_active: isPublishedStatus(status, raw.is_active),
  };
}

export function normalizeSettings(rawRows = []) {
  if (!Array.isArray(rawRows) && rawRows && typeof rawRows === 'object') {
    return { ...rawRows };
  }
  const map = {};
  for (const row of rawRows || []) {
    const key = toStringSafe(row.key || row.setting_key);
    if (key) {
      map[key] = toStringSafe(row.value ?? row.setting_value);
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
