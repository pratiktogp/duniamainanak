# Dunia Main Anak — Katalog Sederhana Mainan Edukatif

Website katalog satu-halaman yang ringan dan minimalis untuk kurasi mainan edukatif anak berbasis **HTML5**, **CSS3 modular**, dan **Vanilla JavaScript (ES Modules)** tanpa dependensi, terhubung langsung ke Google Spreadsheet (8 sheet) melalui public CSV fetch dengan fallback lokal.

## Tautan Penting

- **Repository**: `https://github.com/pratiktogp/duniamainanak`
- **GitHub Pages**: `https://pratiktogp.github.io/duniamainanak/`
- **Sumber Data Google Spreadsheet**: [Google Spreadsheet (8 Sheet)](https://docs.google.com/spreadsheets/d/1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ/edit?usp=sharing)

## Prinsip & Identitas Visual

1. **Sederhana & Satu Halaman**: Semua fitur (pencarian langsung, filter tahap usia, kategori, stimulasi, pengurutan, daftar produk, dan panduan singkat) terpusat di `index.html`. Halaman lama `src/pages/catalog.html` dan `src/pages/home.html` berfungsi sebagai redirect otomatis ke `index.html`.
2. **Nol Dependensi**: Tidak memerlukan Node.js build step, bundler, framework, atau database. Langsung berjalan di GitHub Pages (branch `main`, root `/`).
3. **Sinkronisasi Live Spreadsheet**: Mengambil data CSV dari 8 sheet secara otomatis (`ENABLE_PUBLIC_SHEET_FETCH: true`) dan tetap memiliki fallback lokal serta dukungan opsional Google Apps Script (`ENABLE_API_FETCH: false`).
4. **Identitas Visual Warm Minimalist (Montessori / Scandinavian)**:
   - Tipografi: **Outfit** (heading/brand) + **Plus Jakarta Sans** (body/UI)
   - Latar utama: Warm linen (`#FAF8F5`)
   - Kartu produk: Putih (`#FFFFFF`) dengan border halus (`#E7E1D8`)
   - Permukaan sekunder: Sand soft (`#F3EFE9`)
   - Teks utama: Deep warm charcoal (`#1F2421`)
   - Aksen utama: Terracotta (`#C96A4B`)
   - Aksen pendukung: Sage green (`#4F7A65`)
   - Badge usia lembut: `0+` (`#F3EDE2`), `1+` (`#E8F2EC`), `3+` (`#F8EAE5`)

## Struktur File

```text
.
├── .nojekyll
├── index.html                      # Katalog satu-halaman utama
├── README.md
├── public/
│   └── icons/
│       ├── favicon.svg             # Ikon lengkung Montessori minimal
│       └── logo-mark.svg           # Logo mark Dunia Main Anak
├── docs/
│   ├── project-architecture.md
│   └── spreadsheet-structure.md
└── src/
    ├── components/
    │   ├── empty-state.js          # Tampilan kosong saat hasil filter nihil
    │   ├── filter-bar.js           # Tab usia + dropdown kategori/stimulasi/urutan
    │   ├── footer.js               # Footer satu baris + disclosure afiliasi
    │   ├── navbar.js               # Header sticky minimal
    │   ├── product-card.js         # Kartu produk 4:3 + tautan Shopee
    │   └── section-states.js       # Panduan singkat & modal baca artikel
    ├── config/
    │   ├── app-config.js           # Nama situs, ID Spreadsheet, konfigurasi fetch
    │   └── theme-config.js         # Token warna JS & pemetaan badge usia
    ├── data/
    │   ├── initial-state.js        # Data fallback lokal & definisi tahap usia
    │   └── schemas.js              # Normalisasi 8 sheet Spreadsheet
    ├── pages/
    │   ├── catalog.html            # Redirect shim ke ../../index.html
    │   └── home.html               # Redirect shim ke ../../index.html
    ├── scripts/
    │   └── main.js                 # Controller tunggal aplikasi
    ├── services/
    │   ├── api-client.js           # Fetch CSV publik & kerangka Apps Script
    │   ├── catalog-service.js      # Relasi data, filter, pencarian, pengurutan
    │   └── url-service.js          # Helper path & sinkronisasi query string
    └── styles/
        ├── components.css          # Gaya filter, kartu, panduan, empty state, modal
        ├── layout.css              # Container, header, intro/search, footer
        ├── main.css                # Entrypoint stylesheet
        ├── reset.css               # Reset CSS modern
        └── tokens.css              # Design tokens warm minimalist
```

## Menjalankan Secara Lokal

Karena aplikasi memakai ES Modules (`<script type="module">`), jalankan melalui server HTTP statis lokal (bukan `file://`).

Menggunakan npm:

```bash
npm install
npm run dev
```

Atau menggunakan Python:

```bash
python -m http.server 3000
```

Lalu buka `http://localhost:3000/` di browser.

## Mengaktifkan Integrasi Google Apps Script (Opsional)

1. Deploy Google Apps Script Web App yang membaca 8 sheet dari Spreadsheet `1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ` (contoh kontrak JSON tersedia di `docs/spreadsheet-structure.md`).
2. Buka `src/config/app-config.js`, isi `APPS_SCRIPT_URL` dengan URL Web App deploy, lalu ubah `ENABLE_API_FETCH` menjadi `true`.
3. Commit dan push ke branch `main`; GitHub Pages akan otomatis memperbarui situs.
