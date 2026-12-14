/**
 * State awal aplikasi sebelum integrasi Google Apps Script diaktifkan.
 *
 * Prinsip Penting:
 * - TIDAK ada data produk palsu (PRODUCTS, PRODUCT_SKILLS, ARTICLES, BANNERS, CATEGORIES, SKILLS kosong).
 * - AGE_GROUPS menyediakan kerangka 3 blok usia bertingkat (0+, 1+, 3+) sesuai desain TumbuhCerdas
 *   dan akan otomatis digantikan oleh data dari sheet AGE_GROUPS saat ENABLE_API_FETCH aktif.
 */

import { APP_CONFIG } from '../config/app-config.js';

export const STRUCTURAL_AGE_GROUPS = Object.freeze([
  {
    age_group_id: 'AGE-0',
    code: '0+',
    slug: '0-plus',
    label: 'Bayi & Eksplorasi Awal',
    age_range: '0 – 12 Bulan',
    focus: 'Sensorik & Kontras Visual',
    description: 'Stimulasi genggaman, tekstur lembut, suara ringan, dan pengenalan warna kontras.',
    badge_bg: '#e2f3ea',
    min_months: 0,
    max_months: 12,
    sort_order: 1,
    is_active: true,
  },
  {
    age_group_id: 'AGE-1',
    code: '1+',
    slug: '1-plus',
    label: 'Batita Aktif & Motorik',
    age_range: '1 – 3 Tahun',
    focus: 'Motorik Halus & Kosakata',
    description: 'Melatih koordinasi tangan-mata, menyusun bentuk, sebab-akibat, dan bahasa awal.',
    badge_bg: '#fff3cc',
    min_months: 12,
    max_months: 36,
    sort_order: 2,
    is_active: true,
  },
  {
    age_group_id: 'AGE-3',
    code: '3+',
    slug: '3-plus',
    label: 'Prasekolah & Logika',
    age_range: '3+ Tahun',
    focus: 'Kreativitas & Pemecahan Masalah',
    description: 'Eksplorasi konstruksi, berhitung awal, permainan peran, serta imajinasi terarah.',
    badge_bg: '#e4ebff',
    min_months: 36,
    max_months: null,
    sort_order: 3,
    is_active: true,
  },
]);

export const INITIAL_DATASET = Object.freeze({
  products: [],
  categories: [],
  ageGroups: STRUCTURAL_AGE_GROUPS,
  skills: [],
  productSkills: [],
  articles: [],
  banners: [],
  settings: {
    site_name: APP_CONFIG.SITE_NAME,
    site_tagline: APP_CONFIG.SITE_TAGLINE,
    hero_title: 'Mainan Edukatif Tepat Usia untuk Tumbuh Kembang Optimal',
    hero_subtitle:
      'Temukan kurasi mainan edukatif Shopee pilihan orang tua berdasarkan tahap usia dan stimulasi keterampilan anak — ringkas, terstruktur, dan mudah dipilih.',
    affiliate_disclosure: APP_CONFIG.AFFILIATE_DISCLOSURE,
    spreadsheet_url: APP_CONFIG.SPREADSHEET_URL,
  },
});
