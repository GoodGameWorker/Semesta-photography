import { packageShelf } from './packages.js';
import { createBooking } from './booking.js';
import {
  STUDIO_CONFIG, PORTFOLIO_CATEGORIES, fetchStudioConfig, fetchPortfolio,
  fetchPackages, instagramProfile,
} from './data.js';
import { createSlideshow, initMotion, stage, clearStage, changePhoto, parallax } from './motion.js';

const $ = selector => document.querySelector(selector);
const pad = number => String(number).padStart(2, '0');

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, action, className) {
  const node = el('button', text, className);
  node.type = 'button';
  node.onclick = action;
  return node;
}

// Masing-masing sumber dapat dimuat ulang tanpa menyentuh bagian lain.
async function load(selector, name, fetchData, render, fallback) {
  const status = $(selector);
  status.textContent = 'Memuat ' + name + '…';
  try {
    const data = await fetchData();
    if (!data || (Array.isArray(data) && !data.length)) throw Error('Data kosong');
    render(data);
    status.replaceChildren();
  } catch (error) {
    console.error(name, error);
    status.replaceChildren('Gagal memuat ' + name + '. ',
      button('Coba lagi', () => load(selector, name, fetchData, render, fallback), 'text-link'));
    fallback?.();
  }
}

function photo(container, src, alt, { lazy = false, backup } = {}) {
  const image = new Image();
  image.alt = alt;
  image.draggable = false;
  if (lazy) image.loading = 'lazy';
  image.onerror = () => {
    if (backup && backup !== src) {
      image.src = backup;
      backup = null;
      return;
    }
    const notice = el('span', 'Foto tidak tersedia', 'missing');
    // Kartu galeri sendiri adalah tombol. Coba lagi dari tampilan penuh.
    if (container.tagName !== 'BUTTON') {
      notice.append(button('Coba lagi', () => photo(container, src, alt), 'text-link'));
    }
    image.replaceWith(notice);
  };
  container.replaceChildren(image);
  image.src = src;
}

const menu = $('#menu');
const viewer = $('#viewer');
const toggle = $('#menu-toggle');
let opener;

function openDialog(dialog, trigger) {
  opener = trigger;
  dialog.showModal();
  dialog.scrollTop = 0;
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    if (dialog === menu) toggle.setAttribute('aria-expanded', 'false');
    // Pertahankan foto hingga transisi keluar selesai.
    if (dialog === viewer) setTimeout(() => {
      if (!viewer.open) $('#frame').replaceChildren();
    }, 260);
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const { top, bottom, left, right } = dialog.getBoundingClientRect();
    if (dialog === viewer || event.clientX < left || event.clientX > right ||
        event.clientY < top || event.clientY > bottom) dialog.close();
  });
  // showModal membuat halaman di belakang tidak aktif. Jaga Tab tetap di dialog.
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button, a[href], textarea, input')]
      .filter(node => node.getClientRects().length && !node.disabled);
    const first = controls[0], last = controls.at(-1);
    if (document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
}

const navLinks = [...document.querySelectorAll('#navigation a, .contact-link')];
for (const link of navLinks) {
  const entry = link.cloneNode(true);
  entry.removeAttribute('class');
  entry.removeAttribute('aria-current');
  entry.onclick = () => menu.close();
  $('#menu nav').append(entry);
}
toggle.onclick = () => {
  toggle.setAttribute('aria-expanded', 'true');
  openDialog(menu, toggle);
};
matchMedia('(min-width: 851px)').addEventListener('change', e => {
  if (e.matches && menu.open) menu.close();
});

function syncNav() {
  const current = navLinks.filter(link => $(link.hash).getBoundingClientRect().top < 135).at(-1);
  $('#header').classList.toggle('solid', window.scrollY > 28);
  parallax();
  for (const link of navLinks) {
    if (link === current && link.hasAttribute('aria-current')) continue;
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
let pending = false;
function requestSync() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    syncNav();
  });
}
window.addEventListener('scroll', requestSync, { passive: true });
window.addEventListener('resize', requestSync);

let studio = STUDIO_CONFIG;
let portfolio = [];
const slideshow = createSlideshow();

function renderStudio(data) {
  const { hero, about } = data;
  $('#location').textContent = data.domicileShort;
  $('#tagline').textContent = hero.taglinePrimary;
  $('#light').textContent = hero.taglineLight;
  $('#accent').textContent = hero.taglineAccent;
  $('#about-label').textContent = about.eyebrow;
  photo($('#studio-photo'), about.imageUrl, about.imageAlt, { lazy: true });
  $('#about').replaceChildren(...about.paragraphs.map(line => el('p', line)));
  const profile = instagramProfile(data);
  const link = $('[data-instagram]');
  link.hidden = !profile;
  if (profile) link.href = profile.url;
  else link.removeAttribute('href');
  $('#handle').textContent = profile?.handle || '';
  $('#credit').textContent = '© ' + data.copyrightYear + ' ' + data.brandName;
  studio = data;
  slideshow.configure(studio.hero, portfolio);
}

let filtered = [];
let currentPhoto = 0;
const more = $('#more');
const grid = $('#grid');
const book = createBooking({ el, photo, openDialog, getStudio: () => studio });
const packages = packageShelf({ el, button, photo, book });

function filterGallery(category) {
  packages.connectGallery(category);
  for (const node of $('#filters').children) {
    node.setAttribute('aria-pressed', String(node.dataset.category === category));
  }
  filtered = category === 'Semua' ? portfolio : portfolio.filter(item => item.category === category);
  clearStage(grid.querySelectorAll('.card'));
  grid.replaceChildren();
  if (!filtered.length) grid.append(el('p', 'Belum ada foto dalam kategori ini.'));
  for (let i = 0; i < filtered.length; i += 3) {
    const group = el('div', null, 'spread');
    group.hidden = i > 0;
    filtered.slice(i, i + 3).forEach((item, offset) => {
      const card = button(null, () => {
        currentPhoto = i + offset;
        showPhoto(0);
        openDialog(viewer, card);
      }, 'photo card');
      card.setAttribute('aria-label', 'Perbesar ' + item.title + ', ' + item.category);
      photo(card, item.imageUrl, item.alt, { lazy: true });
      const info = el('span', null, 'info');
      info.append(el('small', item.category), el('span', item.title));
      card.append(info);
      group.append(card);
    });
    grid.append(group);
    stage(group.children);
  }
  more.hidden = filtered.length <= 3;
  more.setAttribute('aria-expanded', 'false');
  more.textContent = 'Lihat ' + (filtered.length - 3) + ' foto lainnya +';
}

more.onclick = () => {
  const expand = more.getAttribute('aria-expanded') === 'false';
  for (const group of [...grid.children].slice(1)) group.hidden = !expand;
  more.setAttribute('aria-expanded', String(expand));
  more.textContent = expand ? 'Tampilkan lebih sedikit −' : 'Lihat ' + (filtered.length - 3) + ' foto lainnya +';
  if (expand) grid.children[1].firstElementChild.focus();
  else $('#portfolio').scrollIntoView();
};

function renderGallery(items) {
  portfolio = items;
  $('#filters').replaceChildren(...PORTFOLIO_CATEGORIES.map(category => {
    const filter = button(category, () => {
      if (filter.getAttribute('aria-pressed') !== 'true') filterGallery(category);
    });
    filter.dataset.category = category;
    const count = category === 'Semua' ? items.length : items.filter(item => item.category === category).length;
    filter.append(el('sup', pad(count)));
    return filter;
  }));
  filterGallery('Semua');
  slideshow.configure(studio.hero, portfolio);
}

function showPhoto(step) {
  currentPhoto = (currentPhoto + step + filtered.length) % filtered.length;
  const item = filtered[currentPhoto];
  photo($('#frame'), item.fullImageUrl || item.imageUrl, item.alt, { backup: item.imageUrl });
  changePhoto($('#frame img'), step);
  $('#photo-title').textContent = item.title;
  $('#meta').textContent = item.category + ' · Foto ilustrasi dari Unsplash';
  $('#counter').textContent = pad(currentPhoto + 1) + ' / ' + pad(filtered.length);
}
$('#previous').onclick = () => showPhoto(-1);
$('#next').onclick = () => showPhoto(1);
$('#frame').onclick = e => {
  if (e.target === e.currentTarget) viewer.close();
};
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(-1);
  if (event.key === 'ArrowRight') showPhoto(1);
});

function swipe(container, advance) {
  let start;
  container.addEventListener('touchstart', e => {
    start = e.touches.length === 1 && !e.target.closest('button, a') ? e.touches[0] : null;
  }, { passive: true });
  container.addEventListener('touchcancel', () => { start = null; });
  container.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      if (e.cancelable) e.preventDefault();
      advance(dx < 0 ? 1 : -1);
    }
  }, { passive: false });
}
swipe(viewer, showPhoto);
swipe($('#hero'), slideshow.advance);

// Data lokal tetap tersedia jika pengambilan konfigurasi gagal.
load('#studio-error', 'informasi studio', fetchStudioConfig, renderStudio, () => renderStudio(STUDIO_CONFIG));
load('#gallery-error', 'galeri', fetchPortfolio, renderGallery);
load('#price-error', 'paket', fetchPackages, packages.render);
syncNav();
initMotion();
