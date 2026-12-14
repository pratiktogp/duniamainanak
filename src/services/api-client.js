/**
 * Kerangka integrasi Google Apps Script Web App untuk membaca 8 sheet Spreadsheet TumbuhCerdas.
 *
 * Status saat ini:
 * - APP_CONFIG.ENABLE_API_FETCH = false
 * - Saat flag bernilai false atau APPS_SCRIPT_URL kosong, fungsi fetchSpreadsheetDataset()
 *   tidak melakukan request jaringan dan langsung mengembalikan status "disabled".
 */

import { APP_CONFIG } from '../config/app-config.js';
import { normalizeDataset } from '../data/schemas.js';

/**
 * Mengambil seluruh dataset 8 sheet dari endpoint Google Apps Script (JSON).
 *
 * Kontrak respon yang diharapkan dari Apps Script doGet():
 * {
 *   "ok": true,
 *   "updatedAt": "2026-...",
 *   "data": {
 *     "PRODUCTS": [...],
 *     "CATEGORIES": [...],
 *     "AGE_GROUPS": [...],
 *     "SKILLS": [...],
 *     "PRODUCT_SKILLS": [...],
 *     "ARTICLES": [...],
 *     "BANNERS": [...],
 *     "SETTINGS": [...]
 *   }
 * }
 */
export async function fetchSpreadsheetDataset(options = {}) {
  const enableFetch = options.enableFetch ?? APP_CONFIG.ENABLE_API_FETCH;
  const endpointUrl = options.endpointUrl ?? APP_CONFIG.APPS_SCRIPT_URL;
  const timeoutMs = options.timeoutMs ?? APP_CONFIG.API_TIMEOUT_MS;

  if (!enableFetch) {
    return {
      status: 'disabled',
      source: 'skeleton',
      data: null,
      error: null,
    };
  }

  if (!endpointUrl) {
    return {
      status: 'unconfigured',
      source: 'skeleton',
      data: null,
      error: new Error('APPS_SCRIPT_URL belum diisi pada src/config/app-config.js.'),
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(endpointUrl, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Apps Script merespons HTTP ${response.status}`);
    }

    const payload = await response.json();
    const rawData = payload?.data ?? payload;
    const normalized = normalizeDataset(rawData);

    return {
      status: 'connected',
      source: 'apps-script',
      updatedAt: payload?.updatedAt || null,
      data: normalized,
      error: null,
    };
  } catch (error) {
    return {
      status: 'error',
      source: 'apps-script',
      data: null,
      error,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
