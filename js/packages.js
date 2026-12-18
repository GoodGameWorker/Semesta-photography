import { PORTFOLIO_ITEMS } from './data.js';
import { stage } from './motion.js';

const $ = selector => document.querySelector(selector);
const compact = matchMedia('(max-width: 1079px)');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const mouse = matchMedia('(hover: hover) and (pointer: fine)');
const pad = number => String(number).padStart(2, '0');

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#' + name);
  svg.setAttribute('aria-hidden', 'true');
  svg.append(use);
  return svg;
}

export function packageShelf({ el, button, photo, book }) {
  const shelf = $('#packages');
  const dots = $('.pack-dots');
  const link = $('#from-gallery');
  let list = [], active = -1, category = 'Semua';
  let hoverFrame, scrollFrame, destination;

  function renderCard(pkg, index) {
    const card = el('article', null, 'package');
    card.dataset.key = pkg.id;
    card.setAttribute('aria-label', pkg.name);
    const face = el('div', null, 'pack-face');
    const art = el('div', null, 'pack-image');
    const source = PORTFOLIO_ITEMS.find(item => item.id === pkg.photo);
    photo(art, source?.imageUrl || './assets/images/hero.jpg', source?.alt || pkg.name,
      { backup: './assets/images/hero.jpg' });
    face.append(art);
    if (pkg.featured) {
      const badge = el('span', pkg.badgeText, 'popular');
      badge.prepend(icon('star'));
      face.append(badge);
    }

    const detail = button(null, () => {
      if (compact.matches && active !== index) {
        select(index);
        return;
      }
      select(index);
      book(detail, pkg, true);
    }, 'open-detail');
    detail.setAttribute('aria-label', 'Detail ' + pkg.name);
    detail.setAttribute('aria-haspopup', 'dialog');
    const label = el('span', 'Detail');
    label.append(icon('plus'));
    detail.append(label);

    const caption = el('div', null, 'pack-caption');
    const title = el('h3', pkg.name.replace(/^Paket /, ''));
    const panel = el('div', null, 'glass');
    const price = el('div', null, 'rate');
    price.append(el('small', pkg.priceNote), el('strong', pkg.price));
    const specs = el('div', null, 'specs');
    for (const [symbol, value] of [['clock', pkg.duration], ['print', pkg.edited + ' foto edit']]) {
      const spec = el('span', value);
      spec.prepend(icon(symbol));
      specs.append(spec);
    }
    const ask = button('Tanya Paket', () => {
      select(index);
      book(ask, pkg);
    }, 'button ask');
    ask.setAttribute('aria-label', 'Tanya ' + pkg.name);
    ask.setAttribute('aria-haspopup', 'dialog');
    ask.append(icon('diagonal'));
    panel.append(price, specs, ask);
    caption.append(title, panel);
    const peek = el('span', title.textContent, 'peek-name');
    peek.setAttribute('aria-hidden', 'true');
    face.append(detail, caption, peek);
    card.append(face);

    // Area penunjuk tetap datar. Hanya permukaan di dalamnya yang dimiringkan.
    card.addEventListener('pointermove', event => {
      if (compact.matches || !mouse.matches || event.pointerType !== 'mouse') return;
      if (active !== index) mark(index);
      if (!motion.matches) return;
      cancelAnimationFrame(hoverFrame);
      hoverFrame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        face.style.transform = 'perspective(1100px) rotateX(' + (-y * 4) + 'deg) rotateY(' + x * 5 + 'deg)';
      });
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(hoverFrame);
      face.style.transform = '';
    });
    card.addEventListener('focusin', event => {
      if (event.target.matches(':focus-visible') && active !== index) select(index, true);
    });
    return card;
  }

  function mark(index) {
    if (active === index || !list[index]) return;
    active = index;
    Array.from(shelf.children).forEach((card, i) => {
      card.classList.toggle('chosen', index === i);
      card.querySelector('.open-detail').setAttribute('aria-label',
        (compact.matches && index !== i ? 'Tampilkan ' : 'Detail ') + list[i].name);
      dots.children[i].setAttribute('aria-pressed', String(i === index));
    });
    $('#pack-index').replaceChildren(el('b', pad(index + 1)), el('span'), el('span', pad(list.length)));
    $('#active-package').textContent = list[index].name + ', ' + (index + 1) + ' dari ' + list.length;
  }

  function position(index) {
    return shelf.children[index].offsetLeft - shelf.firstElementChild.offsetLeft;
  }

  function select(index, instant = false) {
    if (!list.length) return;
    index = (index + list.length) % list.length;
    mark(index);
    destination = null;
    if (!compact.matches) return;
    const left = position(index);
    if (Math.abs(shelf.scrollLeft - left) < 2) return;
    const smooth = motion.matches && !instant;
    if (smooth) destination = left;
    shelf.scrollTo({ left, behavior: smooth ? 'smooth' : 'instant' });
  }

  function onScroll() {
    if (!compact.matches || !list.length) return;
    if (destination !== null && Math.abs(shelf.scrollLeft - destination) > 2) return;
    destination = null;
    let nearest = 0;
    for (let i = 1; i < list.length; i++) {
      if (Math.abs(position(i) - shelf.scrollLeft) < Math.abs(position(nearest) - shelf.scrollLeft)) nearest = i;
    }
    mark(nearest);
  }

  shelf.addEventListener('scroll', () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(onScroll);
  }, { passive: true });
  for (const event of ['pointerdown', 'wheel', 'scrollend']) {
    shelf.addEventListener(event, () => { destination = null; }, { passive: true });
  }
  $('#pack-prev').onclick = () => select(active - 1);
  $('#pack-next').onclick = () => select(active + 1);
  $('#pricelist').addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !list.length) return;
    const keys = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: list.length - 1 };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    select(keys[event.key]);
    if (shelf.contains(event.target)) {
      const target = event.target.classList.contains('ask') ? '.ask' : '.open-detail';
      shelf.children[active].querySelector(target).focus({ preventScroll: true });
    } else if (dots.contains(event.target)) {
      dots.children[active].focus({ preventScroll: true });
    }
  });
  window.addEventListener('resize', () => {
    if (!list.length) return;
    if (compact.matches) select(active, true);
    else shelf.scrollLeft = 0;
  });
  compact.addEventListener('change', () => {
    const index = active;
    active = -1;
    select(index, true);
  });

  function connectGallery(filter) {
    category = filter;
    const i = list.findIndex(pkg => pkg.name === 'Paket ' + filter);
    link.hidden = i < 0;
    if (i < 0) return;
    link.querySelector('span').textContent = 'Lihat Paket ' + filter;
    link.onclick = () => select(i, true);
  }

  function render(packages) {
    const order = ['pkg-wedding', 'pkg-prewedding', 'pkg-wisuda', 'pkg-event'];
    list = [...packages].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    shelf.replaceChildren(...list.map(renderCard));
    dots.replaceChildren(...list.map((pkg, index) => {
      const dot = button(null, () => select(index));
      dot.setAttribute('aria-label', 'Tampilkan ' + pkg.name);
      return dot;
    }));
    $('.pack-nav').hidden = list.length < 2;
    active = -1;
    select(0, true);
    connectGallery(category);
    stage(shelf.children);
  }
  return { render, connectGallery };
}
