# Nuvora Template · Edisi Editorial

[Situs Nuvora Template](https://goodgameworker.github.io/Semesta-photography/) menggunakan HTML, CSS, dan modul JavaScript tanpa tahap build. Berkas di akar cabang `main` dapat disajikan langsung lewat GitHub Pages. Semua aset memakai jalur relatif.

## Menjalankan situs

Buka folder yang memuat `index.html` di server HTTP lokal, misalnya Live Server. Jika Python tersedia, jalankan `python -m http.server 8000 --bind 127.0.0.1` dari folder tersebut lalu buka [pratinjau lokal](http://127.0.0.1:8000/). Membuka berkas HTML langsung melalui protokol file dapat memblokir modul.

## Animasi dan aksesibilitas

- Intro logo tampil sekali per sesi tab pada kunjungan beranda. Klik, sentuh, gulir, atau gunakan keyboard untuk melewatinya. Foto utama dan judul tetap ada bila JavaScript tidak berjalan.
- Sampul berganti setiap delapan detik. Gunakan kontrol jeda atau putar, panah, dan geser layar. Saat kontrol sampul mendapat fokus, panah kiri dan kanan di keyboard juga dapat digunakan. Atur interval dalam milidetik di `STUDIO_CONFIG.hero.slideDuration`.
- Saat tab tersembunyi, sampul keluar layar, atau dialog terbuka, putaran otomatis berhenti sementara. Preferensi sistem untuk mengurangi gerakan menonaktifkan intro, zoom, paralaks, animasi antarmuka, dan putar otomatis. Pengunjung masih bisa memulai tayangan tanpa efek transisi.
- Di galeri, pilih kategori lalu buka foto. Gunakan panah atau geser ke samping. Tekan Escape atau klik di luar foto untuk kembali. Aksen kursor hanya berlaku saat memakai mouse di layar lebar.
- Perilaku animasi ada di `js/motion.js` dan `css/motion.css`. Jika foto sampul berubah, periksa kembali posisi subjek dan keterbacaan teks dengan aturan `data-scene` di sana.

## Paket dan rencana sesi

- Buka bagian `#pricelist` untuk langsung membandingkan empat paket. Di layar lebar, arahkan kursor ke kartu. Pada layar sempit, geser mendatar, ketuk sisi kartu berikutnya, atau gunakan tombol panah dan indikator. Saat fokus ada di karusel, tekan panah kiri atau kanan untuk berpindah, Home untuk ke awal, dan End untuk ke akhir.
- Klik foto atau Detail untuk melihat fasilitas. Pilih Tanya Paket untuk menyiapkan pesan. Tanggal dan lokasi boleh dikosongkan. Tanggal paling awal mengikuti tanggal lokal perangkat. Informasi sesi akan ditambahkan ke pesan, yang tetap dapat disunting sebelum disalin.
- Setiap paket memiliki draf terpisah selama halaman terbuka. Draf hilang saat dimuat ulang. Situs tidak memeriksa kalender studio atau memesan slot. Tombol Salin Pesan menyalin isi kolom pesan.
- Foto tiap paket merujuk ke ID galeri melalui `PRICELIST_PACKAGES[].photo`. Atur komposisi di `css/packages.css`. Logika pemilihan dan dialog ada di `js/packages.js` dan `js/booking.js`.

## Konten dan pemesanan

- Kelola konten di `js/data.js`. Nomor WhatsApp sengaja kosong. Setelah memperoleh nomor resmi, isi `STUDIO_CONFIG.whatsappNumber` dengan digit internasional tanpa spasi dan tanpa tanda plus. Nomor contoh lama diblokir. Muat ulang halaman agar semua dialog pemesanan otomatis menggunakan WhatsApp.
- Instagram dan WhatsApp kosong secara bawaan. Dalam mode demo, pengunjung hanya bisa menyunting dan menyalin draf. Untuk mengaktifkan Instagram, isi `STUDIO_CONFIG.instagramHandle` dan `STUDIO_CONFIG.instagramUrl` dengan nama pengguna dan URL profil HTTPS yang sesuai. Jika kedua kanal aktif, dialog mengutamakan WhatsApp.
- Di `PRICELIST_PACKAGES`, samakan ringkasan `duration` dan `edited` dengan daftar `features` setiap kali rincian paket berubah.
- Data galeri, paket, dan profil studio dimuat secara independen. Bila satu bagian gagal dimuat, tombol Coba lagi hanya memuat ulang bagian tersebut.

## Foto dan tata letak

Foto ilustrasi Unsplash tersimpan di `assets/images/`. Daftar sumber ada di [SUMBER.md](assets/images/SUMBER.md). Saat foto studio tersedia, perbarui sumber, teks alternatif, dan kredit. Sampul memakai `hero.imageUrl` dan urutan pada `hero.slides`. Entri `hero` pada urutan tersebut merujuk ke `hero.wedding`. Profil dan latar kontak juga menggunakan foto lokal di HTML dan CSS.

Komposisi asimetris untuk layar lebar dan sempit ada di `css/editorial.css`. Paket Wedding diberi penekanan visual sebagai pilihan utama. Tidak ada ulasan klien, statistik, atau informasi ketersediaan contoh yang ditampilkan.

Huruf Cormorant Garamond dan Plus Jakarta Sans disertakan secara lokal bersama lisensi SIL Open Font License di `assets/fonts/`.
