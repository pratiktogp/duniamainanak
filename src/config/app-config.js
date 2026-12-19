/**
 * Konfigurasi utama aplikasi katalog mainan edukatif "Dunia Main Anak".
 */

export const SPREADSHEET_ID = '1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ';

export const SPREADSHEET_URL =
  'https://docs.google.com/spreadsheets/d/1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ/edit?usp=sharing';

export const SHEET_NAMES = Object.freeze({
  PRODUCTS: 'PRODUCTS',
  CATEGORIES: 'CATEGORIES',
  AGE_GROUPS: 'AGE_GROUPS',
  SKILLS: 'SKILLS',
  PRODUCT_SKILLS: 'PRODUCT_SKILLS',
  ARTICLES: 'ARTICLES',
  BANNERS: 'BANNERS',
  SETTINGS: 'SETTINGS',
});

export const APP_CONFIG = Object.freeze({
  SITE_NAME: 'Dunia Main Anak',
  SITE_TAGLINE: 'Kurasi sederhana mainan edukatif anak berdasarkan usia dan stimulasi.',
  SITE_LOCALE: 'id-ID',
  CURRENCY: 'IDR',

  // Konfigurasi sumber data (public CSV fetch aktif; Apps Script tetap siap pakai)
  SPREADSHEET_ID,
  SPREADSHEET_URL,
  SHEET_NAMES,
  ENABLE_PUBLIC_SHEET_FETCH: true,
  ENABLE_API_FETCH: false,
  APPS_SCRIPT_URL: '',
  API_TIMEOUT_MS: 10000,

  // Pengaturan katalog & UI
  FEATURED_PRODUCTS_LIMIT: 8,
  HOME_ARTICLES_LIMIT: 4,
  DEFAULT_SORT: 'featured',

  // Kepatuhan affiliate
  AFFILIATE_PLATFORM: 'Shopee',
  AFFILIATE_DISCLOSURE:
    'Tautan produk mengarah ke Shopee. Kami dapat memperoleh komisi tanpa biaya tambahan bagi Anda.',
});
