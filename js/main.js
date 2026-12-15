/**
 * ============================================================================
 * SEMESTA PHOTOGRAPHY — MAIN APPLICATION MODULE (VANILLA JS ES MODULES)
 * ============================================================================
 * Mengelola:
 * - Render konten dinamis dari js/data.js (Firestore-ready async fetchers)
 * - Filter kategori portofolio interaktif
 * - Lightbox modal (Prev/Next, backdrop, Escape, ArrowLeft, ArrowRight)
 * - Sticky navbar & mobile drawer menu
 * - Generator tautan WhatsApp otomatis (encodeURIComponent)
 * - Animasi scroll halus menggunakan Intersection Observer
 * ============================================================================
 */

import {
  PORTFOLIO_CATEGORIES,
  fetchStudioConfig,
  fetchPortfolio,
  fetchPackages,
  fetchTestimonials,
} from './data.js';

/* ==================== APPLICATION STATE ==================== */
const state = {
  config: null,
  portfolio: [],
  filteredPortfolio: [],
  activeCategory: 'Semua',
  lightboxIndex: -1,
  lastFocusedElement: null,
};

/* ==================== HELPER FUNCTIONS ==================== */

/**
 * Membuat URL WhatsApp resmi dengan pesan otomatis ter-encode.
 * @param {string} phoneNumber Nomor WA format internasional (628...)
 * @param {string} message Isi pesan bahasa Indonesia
 * @returns {string}
 */
export function buildWhatsAppUrl(phoneNumber, message) {
  const cleanPhone = String(phoneNumber || '').replace(/[^\d]/g, '');
  const encodedMessage = encodeURIComponent(message || '');
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Menyusun teks pesan pemesanan paket untuk tombol Pricelist.
 * @param {string} brandName
 * @param {string} packageName
 * @returns {string}
 */
function createPackageWaMessage(brandName, packageName) {
  return `Halo ${brandName}, saya tertarik untuk memesan ${packageName}. Boleh minta informasi detail mengenai ketersediaan jadwal dan cara booking-nya?`;
}

/**
 * Format angka dua digit untuk counter lightbox (contoh: 01).
 * @param {number} value
 * @returns {string}
 */
function padTwoDigits(value) {
  return String(value).padStart(2, '0');
}

/**
 * Membuat elemen SVG kecil secara aman tanpa innerHTML rentan XSS.
 */
function createSvgIcon(paths, className = 'icon') {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  if (className) svg.setAttribute('class', className);

  paths.forEach(({ tag, attrs }) => {
    const el = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    svg.appendChild(el);
  });

  return svg;
}

/* ==================== INTERSECTION OBSERVER (SCROLL REVEAL) ==================== */
let revealObserver = null;

function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal--visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  observeRevealElements();
}

function observeRevealElements(root = document) {
  const elements = root.querySelectorAll('.reveal:not(.reveal--visible)');
  if (!revealObserver) {
    elements.forEach((el) => el.classList.add('reveal--visible'));
    return;
  }

  elements.forEach((el) => revealObserver.observe(el));
}

/* ==================== RENDER STUDIO CONFIG & HERO ==================== */
function renderStudioConfig(config) {
  const defaultWaUrl = buildWhatsAppUrl(config.whatsappNumber, config.defaultWaMessage);
  const customWaUrl = buildWhatsAppUrl(config.whatsappNumber, config.customPackageWaMessage);

  // Brand names
  const brandElements = ['#nav-brand-name', '#drawer-brand-name', '#footer-brand-name'];
  brandElements.forEach((selector) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = config.brandName;
  });

  // WhatsApp CTAs
  const waCtaSelectors = ['#nav-wa-cta', '#drawer-wa-cta', '#footer-wa-btn', '#footer-wa-text-link'];
  waCtaSelectors.forEach((selector) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('href', defaultWaUrl);
  });

  const customWaLink = document.getElementById('pricelist-custom-wa');
  if (customWaLink) customWaLink.setAttribute('href', customWaUrl);

  const footerWaText = document.getElementById('footer-wa-text-link');
  if (footerWaText) {
    footerWaText.textContent = `+${config.whatsappNumber.replace(/(\d{2})(\d{3})(\d{4})(\d+)/, '$1 $2-$3-$4')}`;
  }

  // Instagram links
  const igSelectors = ['#drawer-ig-link', '#hero-ig-link', '#footer-ig-btn', '#footer-ig-link'];
  igSelectors.forEach((selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('href', config.instagramUrl);
      if (selector !== '#footer-ig-btn') {
        el.textContent = config.instagramHandle;
      }
    }
  });

  // Hero content
  const heroBg = document.getElementById('hero-bg-image');
  if (heroBg && config.hero) {
    heroBg.alt = config.hero.imageAlt || config.brandName;
    heroBg.addEventListener('load', () => heroBg.classList.add('is-loaded'), { once: true });
    heroBg.src = config.hero.imageUrl;
    if (heroBg.complete) heroBg.classList.add('is-loaded');
  }

  const heroEyebrow = document.getElementById('hero-eyebrow');
  if (heroEyebrow) heroEyebrow.textContent = config.hero.eyebrow;

  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) {
    heroTitle.textContent = '';
    heroTitle.append(
      document.createTextNode(config.hero.taglinePrimary),
      document.createElement('br'),
      Object.assign(document.createElement('em'), { textContent: config.hero.taglineAccent })
    );
  }

  const heroSubtitle = document.getElementById('hero-subtitle');
  if (heroSubtitle) heroSubtitle.textContent = config.hero.subtitle;

  const heroLocation = document.getElementById('hero-location-badge');
  if (heroLocation) heroLocation.textContent = config.domicileShort;

  // About section
  const about = config.about;
  if (about) {
    const aboutImg = document.getElementById('about-image');
    if (aboutImg) {
      aboutImg.src = about.imageUrl;
      aboutImg.alt = about.imageAlt;
    }

    const aboutEyebrow = document.getElementById('about-eyebrow');
    if (aboutEyebrow) aboutEyebrow.textContent = about.eyebrow;

    const aboutHeading = document.getElementById('about-heading');
    if (aboutHeading) aboutHeading.textContent = about.title;

    const badgeLabel = document.querySelector('.about__badge-label');
    const badgeText = document.querySelector('.about__badge-text');
    if (badgeLabel) badgeLabel.textContent = about.badgeLabel;
    if (badgeText) badgeText.textContent = about.badgeText;

    const paragraphsContainer = document.getElementById('about-paragraphs');
    if (paragraphsContainer) {
      paragraphsContainer.textContent = '';
      about.paragraphs.forEach((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        paragraphsContainer.appendChild(p);
      });
    }

    const statsContainer = document.getElementById('about-stats');
    if (statsContainer) {
      statsContainer.textContent = '';
      about.stats.forEach((stat) => {
        const item = document.createElement('div');
        item.className = 'stat-item';

        const val = document.createElement('span');
        val.className = 'stat-item__value';
        val.textContent = stat.value;

        const lbl = document.createElement('span');
        lbl.className = 'stat-item__label';
        lbl.textContent = stat.label;

        item.append(val, lbl);
        statsContainer.appendChild(item);
      });
    }
  }

  // Footer info
  const footerTagline = document.getElementById('footer-tagline');
  if (footerTagline) footerTagline.textContent = config.footerTagline;

  const footerAddress = document.getElementById('footer-address');
  if (footerAddress) footerAddress.textContent = config.address;

  const footerHours = document.getElementById('footer-hours');
  if (footerHours) footerHours.textContent = config.operatingHours;

  const footerEmail = document.getElementById('footer-email-link');
  if (footerEmail) {
    footerEmail.textContent = config.email;
    footerEmail.setAttribute('href', `mailto:${config.email}`);
  }

  const footerCopyright = document.getElementById('footer-copyright');
  if (footerCopyright) {
    footerCopyright.textContent = `© ${config.copyrightYear} ${config.brandName}. Seluruh hak cipta dilindungi.`;
  }
}

/* ==================== RENDER PORTOFOLIO & FILTER ==================== */
function renderPortfolioFilters() {
  const filterContainer = document.getElementById('portfolio-filters');
  if (!filterContainer) return;

  filterContainer.textContent = '';

  PORTFOLIO_CATEGORIES.forEach((category) => {
    const count =
      category === 'Semua'
        ? state.portfolio.length
        : state.portfolio.filter((item) => item.category === category).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${state.activeCategory === category ? ' is-active' : ''}`;
    btn.dataset.category = category;
    btn.setAttribute('aria-pressed', String(state.activeCategory === category));

    const labelSpan = document.createElement('span');
    labelSpan.textContent = category;

    const countSpan = document.createElement('span');
    countSpan.className = 'filter-btn__count';
    countSpan.textContent = String(count);

    btn.append(labelSpan, countSpan);

    btn.addEventListener('click', () => {
      if (state.activeCategory === category) return;
      state.activeCategory = category;
      updateActiveFilterButtons();
      renderPortfolioGrid();
    });

    filterContainer.appendChild(btn);
  });
}

function updateActiveFilterButtons() {
  const buttons = document.querySelectorAll('#portfolio-filters .filter-btn');
  buttons.forEach((btn) => {
    const isActive = btn.dataset.category === state.activeCategory;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function renderPortfolioGrid() {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  state.filteredPortfolio =
    state.activeCategory === 'Semua'
      ? [...state.portfolio]
      : state.portfolio.filter((item) => item.category === state.activeCategory);

  grid.textContent = '';

  if (state.filteredPortfolio.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.className = 'portfolio__empty';
    emptyMsg.textContent = 'Belum ada karya pada kategori ini.';
    grid.appendChild(emptyMsg);
    return;
  }

  const fragment = document.createDocumentFragment();

  state.filteredPortfolio.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'portfolio-card';
    card.style.animationDelay = `${Math.min(index * 55, 360)}ms`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Lihat foto ${item.title} (${item.category}) dalam ukuran penuh`);

    const img = document.createElement('img');
    img.className = 'portfolio-card__img';
    img.src = item.imageUrl;
    img.alt = item.alt || item.title;
    img.loading = 'lazy';
    img.decoding = 'async';

    const overlay = document.createElement('div');
    overlay.className = 'portfolio-card__overlay';

    const topRow = document.createElement('div');
    topRow.className = 'portfolio-card__top';

    const zoomBadge = document.createElement('span');
    zoomBadge.className = 'portfolio-card__zoom';
    zoomBadge.setAttribute('aria-hidden', 'true');
    zoomBadge.appendChild(
      createSvgIcon([
        { tag: 'polyline', attrs: { points: '15 3 21 3 21 9' } },
        { tag: 'polyline', attrs: { points: '9 21 3 21 3 15' } },
        { tag: 'line', attrs: { x1: '21', y1: '3', x2: '14', y2: '10' } },
        { tag: 'line', attrs: { x1: '3', y1: '21', x2: '10', y2: '14' } },
      ])
    );
    topRow.appendChild(zoomBadge);

    const info = document.createElement('div');
    info.className = 'portfolio-card__info';

    const categoryTag = document.createElement('span');
    categoryTag.className = 'portfolio-card__category';
    categoryTag.textContent = item.category;

    const title = document.createElement('h3');
    title.className = 'portfolio-card__title';
    title.textContent = item.title;

    const meta = document.createElement('p');
    meta.className = 'portfolio-card__meta';
    meta.textContent = `${item.location} · ${item.year}`;

    info.append(categoryTag, title, meta);
    overlay.append(topRow, info);
    card.append(img, overlay);

    const handleOpen = () => openLightbox(index, card);
    card.addEventListener('click', handleOpen);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleOpen();
      }
    });

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}

/* ==================== RENDER PRICELIST / PAKET JASA ==================== */
function renderPackages(packages, config) {
  const grid = document.getElementById('pricelist-grid');
  if (!grid) return;

  grid.textContent = '';
  const fragment = document.createDocumentFragment();

  packages.forEach((pkg, index) => {
    const card = document.createElement('article');
    card.className = `pricing-card reveal${pkg.isPopular ? ' pricing-card--popular' : ''}`;
    card.style.setProperty('--reveal-delay', `${index * 80}ms`);

    if (pkg.isPopular && pkg.badgeText) {
      const badge = document.createElement('span');
      badge.className = 'pricing-card__badge';
      badge.textContent = pkg.badgeText;
      card.appendChild(badge);
    }

    const header = document.createElement('div');
    header.className = 'pricing-card__header';

    const name = document.createElement('h3');
    name.className = 'pricing-card__name';
    name.textContent = pkg.name;

    const tagline = document.createElement('p');
    tagline.className = 'pricing-card__tagline';
    tagline.textContent = pkg.tagline;

    const priceWrap = document.createElement('div');
    priceWrap.className = 'pricing-card__price-wrap';

    const priceNote = document.createElement('span');
    priceNote.className = 'pricing-card__price-note';
    priceNote.textContent = pkg.priceNote;

    const price = document.createElement('p');
    price.className = 'pricing-card__price';
    price.textContent = pkg.price;

    priceWrap.append(priceNote, price);
    header.append(name, tagline, priceWrap);

    const featureList = document.createElement('ul');
    featureList.className = 'pricing-card__features';

    pkg.features.forEach((featureText) => {
      const li = document.createElement('li');
      li.className = 'pricing-card__feature';

      const checkIcon = createSvgIcon(
        [{ tag: 'polyline', attrs: { points: '20 6 9 17 4 12' } }],
        'pricing-card__check'
      );

      const textSpan = document.createElement('span');
      textSpan.textContent = featureText;

      li.append(checkIcon, textSpan);
      featureList.appendChild(li);
    });

    const waMessage = createPackageWaMessage(config.brandName, pkg.name);
    const waUrl = buildWhatsAppUrl(config.whatsappNumber, waMessage);

    const cta = document.createElement('a');
    cta.className = `btn btn--full pricing-card__cta ${pkg.isPopular ? 'btn--primary' : 'btn--subtle'}`;
    cta.href = waUrl;
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';
    cta.setAttribute('aria-label', `Pesan ${pkg.name} via WhatsApp`);
    cta.textContent = 'Pesan Paket Ini';

    card.append(header, featureList, cta);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
  observeRevealElements(grid);
}

/* ==================== RENDER TESTIMONI ==================== */
function renderTestimonials(testimonials) {
  const grid = document.getElementById('testimonials-grid');
  if (!grid) return;

  grid.textContent = '';
  const fragment = document.createDocumentFragment();

  testimonials.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'testimonial-card reveal';
    card.style.setProperty('--reveal-delay', `${index * 90}ms`);

    const quoteMark = document.createElement('span');
    quoteMark.className = 'testimonial-card__quote-mark';
    quoteMark.setAttribute('aria-hidden', 'true');
    quoteMark.textContent = '“';

    const stars = document.createElement('div');
    stars.className = 'testimonial-card__stars';
    stars.setAttribute('aria-label', 'Penilaian 5 dari 5 bintang');

    for (let i = 0; i < 5; i += 1) {
      const starSvg = createSvgIcon(
        [
          {
            tag: 'polygon',
            attrs: {
              points:
                '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2',
            },
          },
        ],
        ''
      );
      stars.appendChild(starSvg);
    }

    const quote = document.createElement('blockquote');
    quote.className = 'testimonial-card__quote';
    quote.textContent = item.quote;

    const author = document.createElement('div');
    author.className = 'testimonial-card__author';

    const authorIdentity = document.createElement('div');
    const authorName = document.createElement('p');
    authorName.className = 'testimonial-card__name';
    authorName.textContent = item.clientName;

    const session = document.createElement('p');
    session.className = 'testimonial-card__session';
    session.textContent = item.sessionType;

    authorIdentity.append(authorName, session);

    const date = document.createElement('span');
    date.className = 'testimonial-card__date';
    date.textContent = item.date;

    author.append(authorIdentity, date);
    card.append(quoteMark, stars, quote, author);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
  observeRevealElements(grid);
}

/* ==================== LIGHTBOX MODAL ==================== */
const lightboxEls = {
  modal: document.getElementById('lightbox'),
  backdrop: document.getElementById('lightbox-backdrop'),
  stage: document.querySelector('.lightbox__stage'),
  image: document.getElementById('lightbox-image'),
  category: document.getElementById('lightbox-category'),
  title: document.getElementById('lightbox-title'),
  meta: document.getElementById('lightbox-meta'),
  counter: document.getElementById('lightbox-counter'),
  closeBtn: document.getElementById('lightbox-close'),
  prevBtn: document.getElementById('lightbox-prev'),
  nextBtn: document.getElementById('lightbox-next'),
};

function openLightbox(index, triggerEl = null) {
  if (!lightboxEls.modal || state.filteredPortfolio.length === 0) return;

  state.lightboxIndex = index;
  state.lastFocusedElement = triggerEl || document.activeElement;

  lightboxEls.modal.hidden = false;
  lightboxEls.modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  updateLightboxContent();

  // Trigger transisi CSS di frame berikutnya
  requestAnimationFrame(() => {
    lightboxEls.modal.classList.add('is-open');
    lightboxEls.closeBtn?.focus();
  });
}

function closeLightbox() {
  if (!lightboxEls.modal || lightboxEls.modal.hidden) return;

  lightboxEls.modal.classList.remove('is-open');
  lightboxEls.modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');

  window.setTimeout(() => {
    if (!lightboxEls.modal.classList.contains('is-open')) {
      lightboxEls.modal.hidden = true;
      if (lightboxEls.image) lightboxEls.image.src = '';
    }
  }, 240);

  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
  }
  state.lightboxIndex = -1;
}

function navigateLightbox(step) {
  const total = state.filteredPortfolio.length;
  if (total <= 1) return;

  state.lightboxIndex = (state.lightboxIndex + step + total) % total;
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = state.filteredPortfolio[state.lightboxIndex];
  if (!item) return;

  const total = state.filteredPortfolio.length;
  const imgUrl = item.fullImageUrl || item.imageUrl;

  if (lightboxEls.stage) lightboxEls.stage.classList.add('is-loading');

  if (lightboxEls.image) {
    lightboxEls.image.onload = () => {
      lightboxEls.stage?.classList.remove('is-loading');
    };
    lightboxEls.image.onerror = () => {
      lightboxEls.stage?.classList.remove('is-loading');
    };
    lightboxEls.image.src = imgUrl;
    lightboxEls.image.alt = item.alt || item.title;
    if (lightboxEls.image.complete) {
      lightboxEls.stage?.classList.remove('is-loading');
    }
  }

  if (lightboxEls.category) lightboxEls.category.textContent = item.category;
  if (lightboxEls.title) lightboxEls.title.textContent = item.title;
  if (lightboxEls.meta) lightboxEls.meta.textContent = `${item.location} · ${item.year}`;
  if (lightboxEls.counter) {
    lightboxEls.counter.textContent = `${padTwoDigits(state.lightboxIndex + 1)} / ${padTwoDigits(total)}`;
  }

  // Preload gambar tetangga agar navigasi Prev/Next instan
  if (total > 1) {
    const nextItem = state.filteredPortfolio[(state.lightboxIndex + 1) % total];
    const prevItem = state.filteredPortfolio[(state.lightboxIndex - 1 + total) % total];
    [nextItem, prevItem].forEach((neighbor) => {
      if (!neighbor) return;
      const preloader = new Image();
      preloader.src = neighbor.fullImageUrl || neighbor.imageUrl;
    });
  }
}

function initLightboxEvents() {
  lightboxEls.closeBtn?.addEventListener('click', closeLightbox);
  lightboxEls.backdrop?.addEventListener('click', closeLightbox);
  lightboxEls.prevBtn?.addEventListener('click', () => navigateLightbox(-1));
  lightboxEls.nextBtn?.addEventListener('click', () => navigateLightbox(1));

  document.addEventListener('keydown', (event) => {
    if (!lightboxEls.modal || lightboxEls.modal.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      navigateLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      navigateLightbox(1);
    }
  });
}

/* ==================== STICKY NAVBAR & MOBILE DRAWER ==================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerLinks = document.querySelectorAll('.mobile-drawer__link');
  const navLinks = document.querySelectorAll('.navbar__link');

  // Sticky scrolled appearance
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('site-header--scrolled', window.scrollY > 32);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // Active nav highlight based on visible section
  const sections = ['portfolio', 'pricelist', 'tentang']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length > 0 && typeof IntersectionObserver !== 'undefined') {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('navbar__link--active', matches);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  // Mobile drawer open / close
  const openDrawer = () => {
    menuToggle?.classList.add('is-active');
    menuToggle?.setAttribute('aria-expanded', 'true');
    drawer?.classList.add('is-open');
    drawer?.setAttribute('aria-hidden', 'false');
    backdrop?.classList.add('is-open');
    document.body.classList.add('no-scroll');
    drawerClose?.focus();
  };

  const closeDrawer = () => {
    if (!drawer?.classList.contains('is-open')) return;
    menuToggle?.classList.remove('is-active');
    menuToggle?.setAttribute('aria-expanded', 'false');
    drawer?.classList.remove('is-open');
    drawer?.setAttribute('aria-hidden', 'true');
    backdrop?.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = drawer?.classList.contains('is-open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawerClose?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer?.classList.contains('is-open')) {
      closeDrawer();
      menuToggle?.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820 && drawer?.classList.contains('is-open')) {
      closeDrawer();
    }
  });
}

/* ==================== BOOTSTRAP APPLICATION ==================== */
async function initApp() {
  initNavigation();
  initLightboxEvents();
  initScrollReveal();

  try {
    const [config, portfolio, packages, testimonials] = await Promise.all([
      fetchStudioConfig(),
      fetchPortfolio(),
      fetchPackages(),
      fetchTestimonials(),
    ]);

    state.config = config;
    state.portfolio = portfolio;

    renderStudioConfig(config);
    renderPortfolioFilters();
    renderPortfolioGrid();
    renderPackages(packages, config);
    renderTestimonials(testimonials);

    // Pastikan elemen hero langsung tampil elegan tanpa menunggu scroll
    document.querySelectorAll('.hero .reveal').forEach((el, idx) => {
      el.style.setProperty('--reveal-delay', `${idx * 95}ms`);
      requestAnimationFrame(() => el.classList.add('reveal--visible'));
    });
  } catch (error) {
    console.error('Gagal memuat data Semesta Photography:', error);
  }
}

document.addEventListener('DOMContentLoaded', initApp);
