/**
 * Client pengambilan data katalog (tanpa dependensi):
 * 1. Jika ENABLE_API_FETCH aktif & APPS_SCRIPT_URL terisi -> fetch JSON dari Apps Script.
 * 2. Jika ENABLE_PUBLIC_SHEET_FETCH aktif -> fetch CSV langsung per sheet (headers=1) & parse di browser.
 * 3. Jika jaringan tidak tersedia -> fallback otomatis ke dataset tersinkronisasi lokal.
 */

import { APP_CONFIG, SHEET_NAMES } from '../config/app-config.js';
import { normalizeDataset } from '../data/schemas.js';

/**
 * Parser CSV standar RFC-4180 (mendukung tanda kutip, koma dalam sel, dan baris baru).
 */
export function parseCsvToObjects(csvText = '') {
  const text = String(csvText).replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => String(h || '').trim());
  const objects = [];

  for (let r = 1; r < rows.length; r += 1) {
    const values = rows[r];
    if (values.every((v) => String(v || '').trim() === '')) continue;
    const item = {};
    for (let c = 0; c < headers.length; c += 1) {
      const key = headers[c];
      if (key) item[key] = values[c] ?? '';
    }
    objects.push(item);
  }

  return objects;
}

async function fetchPublicCsvDataset(spreadsheetId, timeoutMs) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const sheetKeys = Object.values(SHEET_NAMES);
    const entries = await Promise.all(
      sheetKeys.map(async (sheetName) => {
        const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(
          spreadsheetId
        )}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(sheetName)}`;
        const response = await fetch(url, {
          method: 'GET',
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} pada ${sheetName}`);
        }
        const csvText = await response.text();
        return [sheetName, parseCsvToObjects(csvText)];
      })
    );

    const rawPayload = Object.fromEntries(entries);
    return {
      status: 'connected',
      source: 'live-sheet',
      updatedAt: new Date().toISOString(),
      data: normalizeDataset(rawPayload),
      error: null,
    };
  } catch (error) {
    return {
      status: 'fallback',
      source: 'local-snapshot',
      data: null,
      error,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function fetchSpreadsheetDataset(options = {}) {
  const enableAppsScript = options.enableFetch ?? APP_CONFIG.ENABLE_API_FETCH;
  const enablePublicFetch = options.enablePublicFetch ?? APP_CONFIG.ENABLE_PUBLIC_SHEET_FETCH;
  const endpointUrl = options.endpointUrl ?? APP_CONFIG.APPS_SCRIPT_URL;
  const timeoutMs = options.timeoutMs ?? APP_CONFIG.API_TIMEOUT_MS;

  if (enableAppsScript && endpointUrl) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(endpointUrl, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const payload = await response.json();
      const rawData = payload?.data ?? payload;
      return {
        status: 'connected',
        source: 'apps-script',
        updatedAt: payload?.updatedAt || null,
        data: normalizeDataset(rawData),
        error: null,
      };
    } catch (error) {
      return {
        status: 'fallback',
        source: 'local-snapshot',
        data: null,
        error,
      };
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  if (enablePublicFetch && APP_CONFIG.SPREADSHEET_ID) {
    return fetchPublicCsvDataset(APP_CONFIG.SPREADSHEET_ID, timeoutMs);
  }

  return {
    status: 'snapshot',
    source: 'local-snapshot',
    data: null,
    error: null,
  };
}
