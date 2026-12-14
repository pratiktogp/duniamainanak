# Arsitektur Proyek TumbuhCerdas

Dokumen ini menjelaskan arsitektur frontend statis TumbuhCerdas, alur data dari Google Spreadsheet menuju UI, sistem desain CSS modular, serta mekanisme publikasi di GitHub Pages.

## 1. Pilihan Teknologi

- **HTML5 Semantik**: Struktur dokumen menggunakan `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, dan `<footer>` dengan dukungan aksesibilitas (`skip-link`, `aria-label`, `aria-live`).
- **CSS3 Modular**: Dipisah berdasarkan lapisan tanggung jawab (`tokens.css` -> `reset.css` -> `layout.css` -> `components.css` -> `home.css` / `catalog.css`), diimpor melalui satu entrypoint `src/styles/main.css`.
- **Vanilla JS (ES Modules)**: Seluruh komponen, konfigurasi, normalisasi skema, dan service ditulis sebagai modul ES standar tanpa bundler atau library pihak ketiga.
- **Tanpa Database / Backend**: Sumber data dikelola di Google Spreadsheet (8 sheet) dan dirancang untuk dikonsumsi melalui Google Apps Script Web App (JSON read-only).

## 2. Alur Data & Pemisahan Layer

```text
Google Spreadsheet (8 Sheet)
        │
        ▼ (Saat ENABLE_API_FETCH: true)
src/services/api-client.js     ──▶ Fetch JSON + timeout + fallback aman
        │
        ▼
src/data/schemas.js            ──▶ Normalisasi tipe data 8 sheet
        │
        ▼
src/services/catalog-service.js ──▶ Join relasi (PRODUCTS + CATEGORIES + AGE_GROUPS + PRODUCT_SKILLS + SKILLS)
        │                           + filter, pencarian, pengurutan, format Rupiah
        ▼
src/scripts/home.js & catalog.js ──▶ Orkestrasi halaman & sinkronisasi URL query string
        │
        ▼
src/components/*.js            ──▶ Render UI modular (Navbar, Hero, FilterBar, ProductCard, EmptyState, Footer)
```

### Status Integrasi Saat Ini
- `APP_CONFIG.ENABLE_API_FETCH` bernilai `false` di `src/config/app-config.js`.
- `src/data/initial-state.js` **tidak menyertakan data produk palsu** (`products: []`, `categories: []`, `skills: []`, `productSkills: []`, `articles: []`, `banners: []`).
- Hanya kerangka struktural 3 blok usia bertingkat (`0+`, `1+`, `3+`) dan pengaturan dasar situs yang tersedia agar hero kuning cerah (`#ffcf3f`) serta filter usia pastel berfungsi sejak awal.

## 3. Sistem Desain & Token Visual

Semua token visual dipusatkan di `src/styles/tokens.css` dan disinkronkan dengan `src/config/theme-config.js`:

- **Tipografi**:
  - Heading & elemen kunci: `Fredoka`
  - Paragraf & kontrol formulir: `Nunito`
- **Palet Warna**:
  - Hero kuning cerah: `#ffcf3f`
  - Aksen biru: `#1d46c2`
  - Navy (teks utama, border tombol pil, footer): `#14213d`
  - Latar katalog abu-biru lembut: `#f1f4fa`
  - Permukaan kartu produk: `#ffffff` dengan `border-radius: 16px`
  - Badge usia pastel:
    - `0+`: `#e2f3ea`
    - `1+`: `#fff3cc`
    - `3+`: `#e4ebff`

## 4. Routing Multi-Halaman & Kompatibilitas GitHub Pages

Karena situs dipublikasikan di subpath GitHub Pages (`https://pratiktogp.github.io/duniamainanak/`):

- File `.nojekyll` di root mencegah pemrosesan Jekyll agar seluruh direktori dan aset disajikan apa adanya.
- Setiap halaman menggunakan **path relatif** dan atribut `data-base-path` pada `<body>`:
  - `index.html`: `data-base-path="."`
  - `src/pages/home.html`: `data-base-path="../.."`
  - `src/pages/catalog.html`: `data-base-path="../.."`
- `src/services/url-service.js` membentuk seluruh tautan navigasi dan query parameter katalog (`?age=0-plus`, `?q=...`, `?category=...`, `?skill=...`, `?sort=...`) secara relatif sehingga konsisten di localhost maupun GitHub Pages.

## 5. Keamanan & Kepatuhan Afiliasi

- Seluruh data string yang dirender ke DOM melewati `escapeHtml()` untuk mencegah XSS dari input Spreadsheet.
- URL gambar dan tautan afiliasi divalidasi protokolnya (`http:` / `https:`) sebelum dirender.
- Tautan affiliate Shopee pada `ProductCard` selalu menyertakan `target="_blank"` dan `rel="noopener noreferrer sponsored nofollow"`.
- Pernyataan keterbukaan afiliasi tampil konsisten di footer navy (`#14213d`).
