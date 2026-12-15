# Semesta Photography

Website frontend untuk jasa fotografi **Semesta Photography** (`@semesta.photographyy`) dengan konsep **Dark Editorial / Cinematic**.

Dibangun menggunakan **HTML5, CSS3 Native (CSS Variables, Flexbox, Grid), dan Vanilla JavaScript (ES Modules)** tanpa framework UI maupun bundler, dengan pemisahan data di `js/data.js` agar siap dimigrasi ke Firebase Firestore.

## Struktur Folder

```text
photography_website/
├── index.html          # Struktur utama halaman (Sticky Navbar, Hero, Galeri, Pricelist, Tentang, Footer, Lightbox)
├── css/
│   └── style.css       # Styling Dark Editorial dengan CSS Variables di :root
├── js/
│   ├── data.js         # Pusat data studio, portofolio, pricelist, testimoni (Firestore-ready)
│   └── main.js         # Render dinamis, filter kategori, lightbox, mobile drawer, generator WA
└── assets/
    └── images/         # Folder untuk menyimpan foto lokal
```

## Cara Mengedit Konten & Foto

1. Buka file `js/data.js`.
2. Ubah konfigurasi studio di objek `STUDIO_CONFIG` (nomor WhatsApp format `628...`, alamat studio, jam operasional, email, dan Instagram).
3. Untuk mengganti foto placeholder Unsplash ke foto lokal:
   - Simpan file foto ke dalam folder `assets/images/` (contoh: `assets/images/wedding-01.jpg`).
   - Ganti `imageUrl` dan `fullImageUrl` pada `PORTFOLIO_ITEMS` (atau `hero.imageUrl` / `about.imageUrl`) menjadi `'./assets/images/wedding-01.jpg'`.

## Cara Menjalankan Secara Lokal

Karena `js/main.js` menggunakan ES Modules (`type="module"`), jalankan melalui server lokal (bukan klik ganda `file://`):

- Menggunakan VS Code Extension **Live Server**, atau
- Menggunakan Node.js: `npx serve`, atau
- Menggunakan Python: `python -m http.server 8000`

## Deploy Gratis ke GitHub Pages

1. Push seluruh isi proyek ini ke repository GitHub.
2. Masuk ke **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Source: Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
4. Klik **Save**, tunggu 1–2 menit hingga tautan website aktif.
