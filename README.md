# TumbuhCerdas — Katalog Affiliate Shopee Mainan Edukatif Anak

Website katalog statis kurasi mainan edukatif & perlengkapan tumbuh kembang anak berbasis **HTML5**, **CSS3 modular**, dan **Vanilla JavaScript (ES Modules)** dengan **nol dependensi**, tanpa database/backend, serta siap terhubung ke Google Spreadsheet (8 sheet) melalui Google Apps Script.

## Tautan Penting

- **Repository**: `https://github.com/pratiktogp/duniamainanak`
- **GitHub Pages**: `https://pratiktogp.github.io/duniamainanak/`
- **Sumber Data Google Spreadsheet**: [TumbuhCerdas Spreadsheet (8 Sheet)](https://docs.google.com/spreadsheets/d/1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ/edit?usp=sharing)

## Prinsip & Spesifikasi Proyek

1. **Nol Dependensi & Statis**: Tidak memerlukan Node.js build step, bundler, framework, atau database. Langsung berjalan di GitHub Pages (branch `main`, root `/`).
2. **Kerangka Apps Script (`ENABLE_API_FETCH: false`)**: Integrasi endpoint Google Apps Script sudah dipetakan di `src/config/app-config.js` dan `src/services/api-client.js`, namun saat ini nonaktif hingga Web App Apps Script siap dihubungkan.
3. **Tanpa Data Produk Palsu**: Tidak ada produk dummy/fiktif di dalam kode. Saat belum terhubung ke Apps Script, UI menampilkan *empty state* yang rapi dan informatif.
4. **Identitas Visual TumbuhCerdas**:
   - Tipografi: **Fredoka** (heading/display) + **Nunito** (teks/UI)
   - Hero kuning cerah (`#ffcf3f`) dengan blok usia bertingkat (`0+`, `1+`, `3+`)
   - Aksen biru (`#1d46c2`)
   - Navy (`#14213d`) untuk teks utama, border tombol pil, dan footer
   - Latar katalog abu-biru lembut (`#f1f4fa`)
   - Kartu produk putih radius `16px`
   - Badge usia pastel: `0+` (`#e2f3ea`), `1+` (`#fff3cc`), `3+` (`#e4ebff`)

## Struktur File

```text
.
├── .nojekyll
├── index.html                      # Halaman utama root untuk GitHub Pages
├── README.md
├── public/
│   └── icons/
│       ├── favicon.svg
│       └── logo-mark.svg
├── docs/
│   ├── project-architecture.md     # Arsitektur aplikasi & panduan deploy
│   └── spreadsheet-structure.md    # Spesifikasi 8 sheet & kontrak Apps Script
└── src/
    ├── components/
    │   ├── empty-state.js
    │   ├── filter-bar.js
    │   ├── footer.js
    │   ├── hero-section.js
    │   ├── navbar.js
    │   ├── product-card.js
    │   └── section-states.js
    ├── config/
    │   ├── app-config.js           # ENABLE_API_FETCH: false, SPREADSHEET_ID, 8 sheet
    │   └── theme-config.js
    ├── data/
    │   ├── initial-state.js        # Dataset kosong tanpa data produk palsu
    │   └── schemas.js              # Normalisasi 8 sheet Spreadsheet
    ├── pages/
    │   ├── catalog.html            # Halaman katalog + filter usia/kategori/skill
    │   └── home.html               # Halaman beranda modular
    ├── scripts/
    │   ├── catalog.js
    │   ├── home.js
    │   └── main.js
    ├── services/
    │   ├── api-client.js           # Kerangka fetch Google Apps Script
    │   ├── catalog-service.js      # Relasi 8 sheet, filter, search, sort
    │   └── url-service.js          # Helper path relatif & query string
    └── styles/
        ├── catalog.css
        ├── components.css
        ├── home.css
        ├── layout.css
        ├── main.css
        ├── reset.css
        └── tokens.css
```

## Menjalankan Secara Lokal

Karena aplikasi memakai ES Modules (`<script type="module">`), jalankan melalui server HTTP statis lokal (bukan `file://`):

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000/` untuk Beranda atau `http://localhost:8000/src/pages/catalog.html` untuk Katalog.

## Mengaktifkan Integrasi Google Apps Script (Tahap Berikutnya)

1. Deploy Google Apps Script Web App yang membaca 8 sheet dari Spreadsheet `1UNm53JtwjMSrK1V3XSwQ0M3HL_y8Z6gmaf3olTB_MaQ` (contoh kontrak JSON tersedia di `docs/spreadsheet-structure.md`).
2. Buka `src/config/app-config.js`, isi `APPS_SCRIPT_URL` dengan URL Web App deploy, lalu ubah `ENABLE_API_FETCH` menjadi `true`.
3. Commit dan push ke branch `main`; GitHub Pages akan otomatis memperbarui situs.
