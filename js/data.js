// Isi kedua kolom Instagram dengan nama pengguna dan URL profil yang sama untuk mengaktifkannya.
export const STUDIO_CONFIG = {
  brandName: 'Nuvora Template',
  instagramHandle: '',
  instagramUrl: '',

  // [EDIT] Ganti dengan nomor WhatsApp aktif Anda (format internasional 628..., tanpa tanda + atau spasi)
  whatsappNumber: '',
  defaultWaMessage:
    'Halo, saya ingin menanyakan ketersediaan jadwal dan konsultasi pemotretan.',
  customPackageWaMessage:
    'Halo, saya tertarik untuk mendiskusikan paket fotografi custom sesuai kebutuhan acara saya.',

  domicileShort: 'Fotografi editorial',
  copyrightYear: 2026,
  hero: {
    id: 'pw-03',
    imageUrl: './assets/images/pw-03.jpg',
    imageAlt: 'Pasangan berbusana pengantin di tepi pantai',
    category: 'Prewedding',
    slides: ['hero', 'ws-02', 'ev-03'],
    wedding: {
      id: 'hero', category: 'Wedding', imageUrl: './assets/images/hero.jpg',
      imageAlt: 'Pasangan pengantin dengan buket bunga di bawah cahaya matahari',
    },
    slideDuration: 8000,
    taglinePrimary: 'Merangkai',
    taglineLight: 'Cahaya,',
    taglineAccent: 'Mengabadikan Cerita',
    subtitle:
      'Layanan fotografi Wedding, Prewedding, Wisuda, dan Event dengan sentuhan editorial yang hangat, intim, dan tak lekang oleh waktu.',
  },

  about: {
    eyebrow: 'Tentang Kami',
    imageUrl: './assets/images/studio.jpg',
    imageAlt: 'Kamera analog dan foto cetak di atas peta',
    paragraphs: [
      'Kami menyukai jeda kecil di tengah perayaan. Tatapan sebelum akad, tangan yang saling menggenggam, tawa setelah toga dilempar ke udara.',
      'Di Nuvora Template, kami memadukan arahan pose dengan pendekatan dokumenter. Ada waktu untuk menata cahaya, ada waktu untuk membiarkan momen berjalan sendiri.',
    ],
  },
};

export function instagramProfile(config) {
  const name = config.instagramHandle?.trim().replace(/^@/, '');
  const url = config.instagramUrl?.trim();
  const match = url?.match(/^https:\/\/(?:www\.)?instagram\.com\/([a-z0-9_][a-z0-9_.]{0,29})\/?(?:[?#].*)?$/i);
  if (!match || match[1].toLowerCase() !== name?.toLowerCase() || name.endsWith('.') || name.includes('..')) return null;
  return { handle: '@' + name, url };
}

export const PORTFOLIO_CATEGORIES = ['Semua', 'Wedding', 'Prewedding', 'Wisuda', 'Event'];

/**
 * Daftar Foto Portofolio
 * Perbarui kedua jalur dan teks alternatif saat mengganti foto contoh.
 */
export const PORTFOLIO_ITEMS = [
  // ---- WEDDING ----
  {
    id: 'wd-01',
    title: 'Janji di Balik Senja',
    category: 'Wedding',
    imageUrl: './assets/images/wd-01.jpg',
    fullImageUrl: './assets/images/wd-01.jpg',
    alt: 'Pengantin melepaskan balon di tengah para tamu',
  },
  {
    id: 'wd-02',
    title: 'Sakralnya Satu Ikrar',
    category: 'Wedding',
    imageUrl: './assets/images/wd-02.jpg',
    fullImageUrl: './assets/images/wd-02.jpg',
    alt: 'Sepasang cincin emas di atas kartu',
  },
  {
    id: 'wd-03',
    title: 'Langkah Menuju Selamanya',
    category: 'Wedding',
    imageUrl: './assets/images/wd-03.jpg',
    fullImageUrl: './assets/images/wd-03.jpg',
    alt: 'Pasangan pengantin berciuman di antara tamu undangan',
  },

  // ---- PREWEDDING ----
  {
    id: 'pw-01',
    title: 'Teduh Bersama di Pagi Hari',
    category: 'Prewedding',
    imageUrl: './assets/images/pw-01.jpg',
    fullImageUrl: './assets/images/pw-01.jpg',
    alt: 'Dua kursi berhias bunga di taman',
  },
  {
    id: 'pw-02',
    title: 'Dialog Tanpa Kata',
    category: 'Prewedding',
    imageUrl: './assets/images/pw-02.jpg',
    fullImageUrl: './assets/images/pw-02.jpg',
    alt: 'Tangan pasangan dengan cincin dan buket bunga',
  },
  {
    id: 'pw-03',
    title: 'Jejak Cahaya Keemasan',
    category: 'Prewedding',
    imageUrl: './assets/images/pw-03.jpg',
    fullImageUrl: './assets/images/pw-03.jpg',
    alt: 'Pasangan berbusana pengantin di tepi pantai',
  },

  // ---- WISUDA ----
  {
    id: 'ws-01',
    title: 'Babak Baru Dimulai',
    category: 'Wisuda',
    imageUrl: './assets/images/ws-01.jpg',
    fullImageUrl: './assets/images/ws-01.jpg',
    alt: 'Wisudawati bertoga menghadap teman-temannya',
  },
  {
    id: 'ws-02',
    title: 'Toga dan Harapan',
    category: 'Wisuda',
    imageUrl: './assets/images/ws-02.jpg',
    fullImageUrl: './assets/images/ws-02.jpg',
    alt: 'Para lulusan melempar topi di depan cakrawala kota',
  },
  {
    id: 'ws-03',
    title: 'Selebrasi Pencapaian',
    category: 'Wisuda',
    imageUrl: './assets/images/ws-03.jpg',
    fullImageUrl: './assets/images/ws-03.jpg',
    alt: 'Perayaan kelulusan di halaman gedung kampus',
  },

  // ---- EVENT ----
  {
    id: 'ev-01',
    title: 'Malam Gala & Apresiasi',
    category: 'Event',
    imageUrl: './assets/images/ev-01.jpg',
    fullImageUrl: './assets/images/ev-01.jpg',
    alt: 'Meja bundar dan layar presentasi di ruang acara',
  },
  {
    id: 'ev-02',
    title: 'Ruang Gagasan & Kolaborasi',
    category: 'Event',
    imageUrl: './assets/images/ev-02.jpg',
    fullImageUrl: './assets/images/ev-02.jpg',
    alt: 'Audiens menyaksikan acara di ruang konferensi',
  },
  {
    id: 'ev-03',
    title: 'Euforia Panggung Malam',
    category: 'Event',
    imageUrl: './assets/images/ev-03.jpg',
    fullImageUrl: './assets/images/ev-03.jpg',
    alt: 'Konfeti di atas penonton konser musik',
  },
];

/**
 * Daftar Paket Pricelist
 */
export const PRICELIST_PACKAGES = [
  {
    id: 'pkg-wisuda',
    photo: 'ws-02',
    name: 'Paket Wisuda',
    tagline: 'Abadikan hari kelulusan bersama keluarga dan sahabat secara elegan.',
    price: 'Rp 450.000',
    priceNote: 'Mulai dari',
    duration: '1,5 jam',
    edited: '25',
    featured: false,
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
    photo: 'pw-03',
    name: 'Paket Prewedding',
    tagline: 'Narasi romantis yang hangat dan sinematik sebelum hari bahagia tiba.',
    price: 'Rp 1.850.000',
    priceNote: 'Mulai dari',
    duration: 'Hingga 4 jam',
    edited: '50',
    featured: false,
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
    photo: 'wd-03',
    name: 'Paket Wedding',
    tagline: 'Dokumentasi lengkap Akad & Resepsi untuk merangkai kisah utuh Anda.',
    price: 'Rp 4.500.000',
    priceNote: 'Mulai dari',
    duration: 'Hingga 8 jam',
    edited: '150+',
    featured: true,
    badgeText: 'Pilihan Utama',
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
    photo: 'ev-03',
    name: 'Paket Event',
    tagline: 'Dokumentasi tajam untuk seminar, konser, launching, dan gathering.',
    price: 'Rp 1.500.000',
    priceNote: 'Mulai dari',
    duration: 'Hingga 4 jam',
    edited: '80+',
    featured: false,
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
