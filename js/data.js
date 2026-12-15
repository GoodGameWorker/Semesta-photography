/**
 * ============================================================================
 * SEMESTA PHOTOGRAPHY — PUSAT DATA KONTEN (FIRESTORE-READY)
 * ============================================================================
 * Seluruh teks, konfigurasi kontak, portofolio, pricelist, dan testimoni
 * dipusatkan di file ini agar mudah dikelola maupun dimigrasi ke Firebase
 * Firestore di masa mendatang tanpa membongkar index.html dan css/style.css.
 *
 * CARA MENGGANTI FOTO PLACEHOLDER UNSPLASH KE FOTO LOKAL:
 * 1. Simpan foto Anda ke dalam folder: assets/images/
 *    Contoh: assets/images/wedding-01.jpg
 * 2. Ganti properti `imageUrl` dan `fullImageUrl` di bawah menjadi path lokal:
 *    imageUrl: './assets/images/wedding-01.jpg',
 *    fullImageUrl: './assets/images/wedding-01.jpg',
 * ============================================================================
 */

export const STUDIO_CONFIG = {
  brandName: 'Semesta Photography',
  instagramHandle: '@semesta.photographyy',
  instagramUrl: 'https://www.instagram.com/semesta.photographyy',

  // [EDIT] Ganti dengan nomor WhatsApp aktif Anda (format internasional 628..., tanpa tanda + atau spasi)
  whatsappNumber: '6281234567890',
  defaultWaMessage:
    'Halo Semesta Photography, saya ingin menanyakan ketersediaan jadwal dan konsultasi pemotretan.',
  customPackageWaMessage:
    'Halo Semesta Photography, saya tertarik untuk mendiskusikan paket fotografi custom sesuai kebutuhan acara saya.',

  // [EDIT] Ganti domisili studio, jam operasional, dan email sesuai kebutuhan Anda
  domicileShort: 'Yogyakarta & Sekitarnya',
  address: 'Jl. Palagan Tentara Pelajar No. 48, Sleman, Yogyakarta',
  operatingHours: 'Senin – Minggu, 09.00 – 20.00 WIB (By Appointment)',
  email: 'hello@semestaphotography.id',
  copyrightYear: 2026,
  footerTagline:
    'Studio fotografi editorial & dokumentasi momen spesial untuk Wedding, Prewedding, Wisuda, dan Event.',

  hero: {
    // [EDIT] Ganti dengan './assets/images/hero-cover.jpg' jika sudah punya foto lokal
    imageUrl:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Momen pernikahan sinematik yang diabadikan oleh Semesta Photography',
    eyebrow: 'Semesta Photography · Visual Storytelling',
    taglinePrimary: 'Merangkai Cahaya,',
    taglineAccent: 'Mengabadikan Cerita',
    subtitle:
      'Layanan fotografi Wedding, Prewedding, Wisuda, dan Event dengan sentuhan editorial yang hangat, intim, dan tak lekang oleh waktu.',
  },

  about: {
    eyebrow: 'Tentang Kami',
    title: 'Menjaga Rasa Tetap Hidup dalam Setiap Frame',
    badgeLabel: 'Est. 2021',
    badgeText: 'Editorial & Candid',
    // [EDIT] Ganti dengan './assets/images/about-studio.jpg' jika sudah punya foto lokal
    imageUrl:
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Tim fotografer Semesta Photography dengan kamera saat sesi pemotretan',
    paragraphs: [
      'Semesta Photography lahir dari keyakinan bahwa setiap pertemuan, tawa, dan haru layak dikenang sebagaimana rasanya saat itu terjadi. Kami memadukan estetika editorial dengan pendekatan dokumenter yang tenang dan alami.',
      'Mulai dari prosesi pernikahan yang sakral, sesi prewedding penuh kehangatan, hari kelulusan yang membanggakan, hingga perhelatan event berskala besar—tim kami hadir bukan sekadar memotret, melainkan merangkai narasi visual yang personal untuk Anda.',
    ],
    stats: [
      { value: '450+', label: 'Momen Diabadikan' },
      { value: '4+ Thn', label: 'Pengalaman Visual' },
      { value: '100%', label: 'Dedikasi & Kurasi' },
    ],
  },
};

export const PORTFOLIO_CATEGORIES = ['Semua', 'Wedding', 'Prewedding', 'Wisuda', 'Event'];

/**
 * Daftar Foto Portofolio
 * Untuk mengganti ke foto lokal, cukup ubah URL Unsplash menjadi './assets/images/nama-file.jpg'
 */
export const PORTFOLIO_ITEMS = [
  // ---- WEDDING ----
  {
    id: 'wd-01',
    title: 'Janji di Balik Senja',
    category: 'Wedding',
    location: 'Yogyakarta',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=88',
    alt: 'Pasangan pengantin berjalan bergandengan tangan saat resepsi pernikahan',
  },
  {
    id: 'wd-02',
    title: 'Sakralnya Satu Ikrar',
    category: 'Wedding',
    location: 'Magelang',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=88',
    alt: 'Potret detail cincin dan tangan pengantin dalam suasana hangat',
  },
  {
    id: 'wd-03',
    title: 'Langkah Menuju Selamanya',
    category: 'Wedding',
    location: 'Solo',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=88',
    alt: 'Pengantin tersenyum bahagia di momen perayaan pernikahan outdoor',
  },

  // ---- PREWEDDING ----
  {
    id: 'pw-01',
    title: 'Teduh Bersama di Pagi Hari',
    category: 'Prewedding',
    location: 'Kaliurang',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=88',
    alt: 'Sesi foto prewedding pasangan di alam terbuka dengan pencahayaan lembut',
  },
  {
    id: 'pw-02',
    title: 'Dialog Tanpa Kata',
    category: 'Prewedding',
    location: 'Bandung',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1600&q=88',
    alt: 'Potret candid pasangan prewedding saling bertatapan dengan hangat',
  },
  {
    id: 'pw-03',
    title: 'Jejak Cahaya Keemasan',
    category: 'Prewedding',
    location: 'Parangtritis',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1600&q=88',
    alt: 'Foto prewedding pasangan saat golden hour dengan tone sinematik',
  },

  // ---- WISUDA ----
  {
    id: 'ws-01',
    title: 'Babak Baru Dimulai',
    category: 'Wisuda',
    location: 'Kampus UGM',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1600&q=88',
    alt: 'Potret perayaan wisuda mengenakan toga dengan senyum penuh bangga',
  },
  {
    id: 'ws-02',
    title: 'Toga dan Harapan',
    category: 'Wisuda',
    location: 'Yogyakarta',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=88',
    alt: 'Momen kebahagiaan wisudawan dan sahabat saat merayakan kelulusan',
  },
  {
    id: 'ws-03',
    title: 'Selebrasi Pencapaian',
    category: 'Wisuda',
    location: 'Semarang',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=1600&q=88',
    alt: 'Wisudawan memegang ijazah dalam potret editorial outdoor',
  },

  // ---- EVENT ----
  {
    id: 'ev-01',
    title: 'Malam Gala & Apresiasi',
    category: 'Event',
    location: 'Jakarta',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=88',
    alt: 'Suasana elegan acara gala dan seminar korporat malam hari',
  },
  {
    id: 'ev-02',
    title: 'Ruang Gagasan & Kolaborasi',
    category: 'Event',
    location: 'Yogyakarta',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=88',
    alt: 'Dokumentasi konferensi dan audiens dengan tata cahaya panggung dramatis',
  },
  {
    id: 'ev-03',
    title: 'Euforia Panggung Malam',
    category: 'Event',
    location: 'Surabaya',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
    fullImageUrl:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=88',
    alt: 'Dokumentasi konser musik dan festival dengan sorotan cahaya meriah',
  },
];

/**
 * Daftar Paket Pricelist
 */
export const PRICELIST_PACKAGES = [
  {
    id: 'pkg-wisuda',
    name: 'Paket Wisuda',
    tagline: 'Abadikan hari kelulusan bersama keluarga dan sahabat secara elegan.',
    price: 'Rp 450.000',
    priceNote: 'Mulai dari',
    isPopular: false,
    badgeText: '',
    features: [
      'Durasi pemotretan 1,5 jam (1 lokasi)',
      '1 Fotografer profesional + arahan pose',
      'Unlimited shoot & seluruh file original',
      '25 foto pilihan edit warna editorial',
      'Pengiriman rapi via Google Drive (maks. 3 hari)',
    ],
  },
  {
    id: 'pkg-prewedding',
    name: 'Paket Prewedding',
    tagline: 'Narasi romantis yang hangat dan sinematik sebelum hari bahagia tiba.',
    price: 'Rp 1.850.000',
    priceNote: 'Mulai dari',
    isPopular: false,
    badgeText: '',
    features: [
      'Durasi pemotretan hingga 4 jam (2 lokasi)',
      '1 Fotografer utama + 1 asisten lighting',
      'Konsultasi konsep, wardrobe & moodboard',
      '50 foto edit tone editorial resolusi penuh',
      '2 foto cetak 16R lengkap dengan bingkai',
      'Galeri online pribadi via Google Drive',
    ],
  },
  {
    id: 'pkg-wedding',
    name: 'Paket Wedding',
    tagline: 'Dokumentasi lengkap Akad & Resepsi untuk merangkai kisah utuh Anda.',
    price: 'Rp 4.500.000',
    priceNote: 'Mulai dari',
    isPopular: true,
    badgeText: 'Paling Populer',
    features: [
      'Liputan penuh hingga 8 jam (Akad & Resepsi)',
      '2 Fotografer profesional (Candid & Formal)',
      '150+ foto edit warna editorial siap cetak',
      '10 foto teaser cepat H+1 untuk media sosial',
      '1 Album eksklusif Hardcover 20×30 cm (20 hal.)',
      'Flashdisk kayu eksklusif + backup Google Drive',
    ],
  },
  {
    id: 'pkg-event',
    name: 'Paket Event',
    tagline: 'Dokumentasi tajam untuk seminar, konser, launching, dan gathering.',
    price: 'Rp 1.500.000',
    priceNote: 'Mulai dari',
    isPopular: false,
    badgeText: '',
    features: [
      'Liputan acara hingga 4 jam operasional',
      '1 Fotografer dokumentasi & suasana venue',
      '80+ foto terseleksi & color grading bersih',
      'Fast delivery 15 foto highlight di hari yang sama',
      'Akses galeri Google Drive untuk seluruh tim',
    ],
  },
];

/**
 * Daftar Testimoni Klien
 */
export const TESTIMONIALS = [
  {
    id: 'testi-01',
    quote:
      'Hasil foto wedding kami benar-benar melampaui ekspektasi. Tone warnanya hangat dan timeless, setiap momen candid keluarga tertangkap tanpa terasa dibuat-buat. Timnya juga super ramah dan menenangkan!',
    clientName: 'Nadia & Rafi',
    sessionType: 'Paket Wedding',
    date: 'Februari 2026',
  },
  {
    id: 'testi-02',
    quote:
      'Awalnya kami agak kaku di depan kamera, tapi fotografer Semesta sabar banget ngarahin gaya sampai kami lupa lagi difoto. Hasil prewedding-nya seperti majalah editorial, semua teman langsung tanya vendornya.',
    clientName: 'Clara & Dimas',
    sessionType: 'Paket Prewedding',
    date: 'Januari 2026',
  },
  {
    id: 'testi-03',
    quote:
      'Booking untuk sesi wisuda sangat praktis via WhatsApp, tepat waktu di lokasi, dan pengerjaan editing-nya cepat banget. Orang tua saya senang sekali melihat hasil foto keluarga yang rapi dan estetik.',
    clientName: 'Aulia Rahman, S.T.',
    sessionType: 'Paket Wisuda',
    date: 'Desember 2025',
  },
];

/* ============================================================================
 * ASYNC DATA FETCHERS (SIAP MIGRASI KE FIREBASE FIRESTORE)
 * ----------------------------------------------------------------------------
 * Saat nanti bermigrasi ke Firebase Firestore, cukup ganti isi masing-masing
 * fungsi di bawah ini dengan query Firestore (contoh: getDocs / getDoc) tanpa
 * perlu mengubah kode rendering di js/main.js.
 * ============================================================================ */

/**
 * Mengambil konfigurasi umum studio.
 * @returns {Promise<typeof STUDIO_CONFIG>}
 */
export async function fetchStudioConfig() {
  // Contoh migrasi Firestore:
  // const snap = await getDoc(doc(db, 'settings', 'studioConfig'));
  // return snap.exists() ? snap.data() : STUDIO_CONFIG;
  return structuredClone(STUDIO_CONFIG);
}

/**
 * Mengambil seluruh item galeri portofolio.
 * @returns {Promise<typeof PORTFOLIO_ITEMS>}
 */
export async function fetchPortfolio() {
  // Contoh migrasi Firestore:
  // const snapshot = await getDocs(query(collection(db, 'portfolio'), orderBy('order', 'asc')));
  // return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  return structuredClone(PORTFOLIO_ITEMS);
}

/**
 * Mengambil daftar paket layanan / pricelist.
 * @returns {Promise<typeof PRICELIST_PACKAGES>}
 */
export async function fetchPackages() {
  // Contoh migrasi Firestore:
  // const snapshot = await getDocs(query(collection(db, 'packages'), orderBy('order', 'asc')));
  // return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  return structuredClone(PRICELIST_PACKAGES);
}

/**
 * Mengambil daftar testimoni klien.
 * @returns {Promise<typeof TESTIMONIALS>}
 */
export async function fetchTestimonials() {
  // Contoh migrasi Firestore:
  // const snapshot = await getDocs(collection(db, 'testimonials'));
  // return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  return structuredClone(TESTIMONIALS);
}
