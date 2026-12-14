/**
 * Konfigurasi utama aplikasi katalog affiliate Shopee "TumbuhCerdas".
 *
 * Catatan Integrasi:
 * - Saat ini integrasi Google Apps Script masih berupa kerangka (ENABLE_API_FETCH: false).
 * - Ketika endpoint Web App Google Apps Script sudah siap, isi APPS_SCRIPT_URL
 *   dan ubah ENABLE_API_FETCH menjadi true.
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
  SITE_NAME: 'TumbuhCerdas',
  SITE_TAGLINE: 'Kurasi Mainan Edukatif & Perlengkapan Tumbuh Kembang Anak',
  SITE_LOCALE: 'id-ID',
  CURRENCY: 'IDR',

  // Konfigurasi sumber data Google Spreadsheet & kerangka Apps Script
  SPREADSHEET_ID,
  SPREADSHEET_URL,
  SHEET_NAMES,
  ENABLE_API_FETCH: false,
  APPS_SCRIPT_URL: '',
  API_TIMEOUT_MS: 10000,

  // Pengaturan katalog & UI
  FEATURED_PRODUCTS_LIMIT: 8,
  HOME_ARTICLES_LIMIT: 3,
  DEFAULT_SORT: 'featured',

  // Kepatuhan affiliate
  AFFILIATE_PLATFORM: 'Shopee',
  AFFILIATE_DISCLOSURE:
    'TumbuhCerdas merupakan katalog kurasi independen. Sebagian tautan produk mengarah ke Shopee melalui program afiliasi tanpa biaya tambahan bagi Anda.',
});
