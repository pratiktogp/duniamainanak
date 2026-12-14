# Struktur Google Spreadsheet TumbuhCerdas (8 Sheet)

Dokumen ini menjelaskan struktur 8 sheet pada sumber data Google Spreadsheet TumbuhCerdas serta kontrak JSON yang diharapkan oleh kerangka `src/services/api-client.js` dan `src/data/schemas.js`.

- **Spreadsheet URL**: https://docs.google.com/spreadsheets/d/1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ/edit?usp=sharing
- **Spreadsheet ID**: `1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ`

---

## Ringkasan 8 Sheet & Relasi

| No | Nama Sheet | Peran Utama | Relasi Kunci |
|----|------------|-------------|--------------|
| 1 | `PRODUCTS` | Daftar utama produk kurasi affiliate Shopee | `category_id` -> `CATEGORIES`, `age_group_id` -> `AGE_GROUPS` |
| 2 | `CATEGORIES` | Master kategori mainan / perlengkapan | Direferensikan oleh `PRODUCTS` & `ARTICLES` |
| 3 | `AGE_GROUPS` | Master kelompok usia bertingkat (`0+`, `1+`, `3+`) | Direferensikan oleh `PRODUCTS` & `ARTICLES` |
| 4 | `SKILLS` | Master keterampilan / fokus stimulasi anak | Dihubungkan lewat `PRODUCT_SKILLS` |
| 5 | `PRODUCT_SKILLS` | Tabel penghubung many-to-many produk & skill | `product_id` -> `PRODUCTS`, `skill_id` -> `SKILLS` |
| 6 | `ARTICLES` | Daftar panduan / catatan tumbuh kembang | `age_group_id` -> `AGE_GROUPS`, `category_id` -> `CATEGORIES` |
| 7 | `BANNERS` | Banner sorotan promosi / kurasi musiman | Ditampilkan di slot banner beranda |
| 8 | `SETTINGS` | Konfigurasi teks situs & keterbukaan afiliasi | Pasangan `setting_key` & `setting_value` |

---

## Detail Kolom per Sheet

### 1. `PRODUCTS`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `product_id` | String (PK) | ID unik produk, mis. `PRD-001` |
| `slug` | String | Slug ramah URL |
| `title` | String | Nama produk yang tampil di kartu katalog |
| `short_description` | String | Deskripsi singkat manfaat mainan |
| `category_id` | String (FK) | Mengacu ke `CATEGORIES.category_id` |
| `age_group_id` | String (FK) | Mengacu ke `AGE_GROUPS.age_group_id` |
| `price` | Number | Harga tampil dalam Rupiah (tanpa simbol) |
| `original_price` | Number | Opsional, harga coret jika sedang diskon |
| `image_url` | URL | URL gambar produk (HTTPS) |
| `affiliate_url` | URL | Tautan affiliate Shopee (`https://...`) |
| `merchant_name` | String | Opsional, nama toko Shopee |
| `rating` | Number | Opsional, rating `0`–`5` |
| `badge_label` | String | Opsional, label singkat mis. `Favorit`, `SNI` |
| `is_featured` | Boolean | `TRUE` untuk tampil di bagian Katalog Pilihan beranda |
| `is_active` | Boolean | `TRUE` agar produk tampil di website |
| `sort_order` | Number | Urutan tampilan default (kecil ke besar) |
| `updated_at` | String/Date | Tanggal pembaruan terakhir (`YYYY-MM-DD`) |

### 2. `CATEGORIES`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `category_id` | String (PK) | ID unik kategori, mis. `CAT-001` |
| `slug` | String | Slug untuk parameter filter `?category=` |
| `name` | String | Nama kategori |
| `description` | String | Deskripsi singkat kategori |
| `icon` | String | Opsional, kode/nama ikon |
| `sort_order` | Number | Urutan tampilan |
| `is_active` | Boolean | Status aktif |

### 3. `AGE_GROUPS`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `age_group_id` | String (PK) | ID unik kelompok usia, mis. `AGE-0`, `AGE-1`, `AGE-3` |
| `code` | String | Kode bertingkat: `0+`, `1+`, `3+` |
| `slug` | String | Slug query string: `0-plus`, `1-plus`, `3-plus` |
| `label` | String | Nama tahap usia |
| `age_range` | String | Rentang usia, mis. `0 – 12 Bulan` |
| `focus` | String | Fokus stimulasi utama |
| `description` | String | Penjelasan singkat tahap usia |
| `badge_bg` | Hex Color | Warna badge pastel (`#e2f3ea`, `#fff3cc`, `#e4ebff`) |
| `min_months` | Number | Batas usia minimum dalam bulan |
| `max_months` | Number/Empty | Batas usia maksimum dalam bulan (kosong untuk `3+`) |
| `sort_order` | Number | Urutan tingkat (`1`, `2`, `3`) |
| `is_active` | Boolean | Status aktif |

### 4. `SKILLS`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `skill_id` | String (PK) | ID unik keterampilan, mis. `SKL-001` |
| `slug` | String | Slug untuk parameter filter `?skill=` |
| `name` | String | Nama keterampilan (mis. Motorik Halus, Sensorik) |
| `description` | String | Penjelasan singkat |
| `sort_order` | Number | Urutan tampilan |
| `is_active` | Boolean | Status aktif |

### 5. `PRODUCT_SKILLS`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `product_id` | String (FK) | Mengacu ke `PRODUCTS.product_id` |
| `skill_id` | String (FK) | Mengacu ke `SKILLS.skill_id` |

### 6. `ARTICLES`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `article_id` | String (PK) | ID unik artikel |
| `slug` | String | Slug artikel |
| `title` | String | Judul panduan |
| `excerpt` | String | Ringkasan singkat |
| `age_group_id` | String (FK) | Opsional, mengacu ke `AGE_GROUPS` |
| `category_id` | String (FK) | Opsional, mengacu ke `CATEGORIES` |
| `cover_image_url` | URL | Opsional, gambar sampul |
| `article_url` | URL | Tautan artikel lengkap |
| `read_time_minutes` | Number | Estimasi waktu baca |
| `published_at` | String/Date | Tanggal publikasi |
| `is_published` | Boolean | `TRUE` agar tampil |

### 7. `BANNERS`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `banner_id` | String (PK) | ID unik banner |
| `placement` | String | Posisi banner, mis. `home_top` |
| `title` | String | Judul banner |
| `subtitle` | String | Subjudul / deskripsi banner |
| `cta_label` | String | Teks tombol CTA |
| `cta_url` | URL | Tautan tujuan CTA |
| `image_url` | URL | Opsional, URL gambar banner |
| `sort_order` | Number | Urutan prioritas |
| `is_active` | Boolean | Status aktif |

### 8. `SETTINGS`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `setting_key` | String (PK) | Kunci konfigurasi (`site_name`, `site_tagline`, `hero_title`, `hero_subtitle`, `affiliate_disclosure`) |
| `setting_value` | String | Nilai teks pengaturan |

---

## Kontrak JSON Google Apps Script (`doGet`)

Saat nanti integrasi Google Apps Script diaktifkan, Web App cukup mengembalikan JSON dengan struktur berikut:

```json
{
  "ok": true,
  "updatedAt": "2026-12-14T00:00:00.000Z",
  "data": {
    "PRODUCTS": [],
    "CATEGORIES": [],
    "AGE_GROUPS": [],
    "SKILLS": [],
    "PRODUCT_SKILLS": [],
    "ARTICLES": [],
    "BANNERS": [],
    "SETTINGS": []
  }
}
```

### Contoh Kerangka `Code.gs` (Apps Script)

```javascript
const SPREADSHEET_ID = '1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ';
const SHEETS = [
  'PRODUCTS',
  'CATEGORIES',
  'AGE_GROUPS',
  'SKILLS',
  'PRODUCT_SKILLS',
  'ARTICLES',
  'BANNERS',
  'SETTINGS',
];

function doGet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const data = {};

  SHEETS.forEach((name) => {
    const sheet = ss.getSheetByName(name);
    if (!sheet) {
      data[name] = [];
      return;
    }
    const values = sheet.getDataRange().getValues();
    if (values.length < 2) {
      data[name] = [];
      return;
    }
    const headers = values[0].map((h) => String(h).trim());
    data[name] = values.slice(1).map((row) => {
      const item = {};
      headers.forEach((key, idx) => {
        if (key) item[key] = row[idx];
      });
      return item;
    });
  });

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, updatedAt: new Date().toISOString(), data }))
    .setMimeType(ContentService.MimeType.JSON);
}
```
