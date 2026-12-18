// Semua isi tetap terlihat tanpa observer dan tanpa efek masuk.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 851px)');
const $ = selector => document.querySelector(selector);
const ease = 'cubic-bezier(.2,.72,.25,1)';
const active = new Set();

function enter(node, from, duration = 620, delay = 0) {
  if (!node || reduce.matches || !node.animate || document.hidden) return;
  const effect = node.animate([from, { opacity: 1, transform: 'none' }],
    { duration, delay, easing: ease, fill: 'backwards' });
  active.add(effect);
  effect.onfinish = effect.oncancel = () => active.delete(effect);
}

function intro() {
  if (reduce.matches || location.hash || scrollY > 0 || document.hidden) return;
  let first = true;
  try {
    first = !sessionStorage.getItem('semesta-intro');
    sessionStorage.setItem('semesta-intro', '1');
  } catch { /* Penyimpanan sesi bersifat opsional. */ }
  let logo;
  if (first) {
    logo = document.createElement('div');
    logo.id = 'intro';
    logo.setAttribute('aria-hidden', 'true');
    logo.inert = true;
    const wordmark = document.createElement('div');
    wordmark.className = 'brand';
    wordmark.append(...Array.from($('.brand').children, node => node.cloneNode(true)));
    logo.append(wordmark);
    document.body.append(logo);
  }
  const delay = first ? 820 : 0;
  ['#location', '#tagline', '#light', '#accent', '#hero .actions', '.slider'].forEach((selector, i) => {
    enter($(selector), { opacity: 0, transform: 'translateY(20px)' }, 750, delay + i * 90);
  });
  const events = new AbortController();
  const opening = [...active];
  function skip(event) {
    if (event) for (const effect of opening) effect.cancel();
    logo?.remove();
    events.abort();
  }
  for (const event of ['pointerdown', 'keydown', 'scroll']) {
    window.addEventListener(event, skip, { passive: true, signal: events.signal });
  }
  setTimeout(() => skip(), delay + 1200);
  if (logo) logo.addEventListener('animationend', e => {
    if (e.target === logo) logo.remove();
  });
}

const reveal = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    reveal.unobserve(entry.target);
    const node = entry.target;
    if (!node.matches(':focus-within') && entry.boundingClientRect.top > 35) {
      enter(node, { opacity: .12, transform: 'translateY(24px)' }, 660, +node.dataset.delay);
    }
  }
}, { threshold: .03 }) : null;

export function stage(nodes) {
  if (!reveal || reduce.matches) return;
  Array.from(nodes).forEach((node, index) => {
    node.dataset.delay = (index % 4) * 65;
    reveal.observe(node);
  });
}

export function clearStage(nodes) {
  for (const node of nodes) reveal?.unobserve(node);
}

export function changePhoto(node, step) {
  enter(node, { opacity: .15, transform: step ? 'translateX(' + step * 28 + 'px)' : 'scale(.965)' }, 365);
  enter($('.caption'), { opacity: .25, transform: 'translateY(7px)' }, 340);
}

function cursor() {
  const grid = $('#grid');
  const lens = document.createElement('div');
  lens.id = 'lens';
  lens.setAttribute('aria-hidden', 'true');
  document.body.append(lens);
  const hide = () => lens.classList.remove('over');
  grid.addEventListener('pointermove', event => {
    if (!fine.matches || reduce.matches || event.pointerType !== 'mouse' || !event.target.closest('.card')) {
      hide();
      return;
    }
    lens.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
    lens.classList.add('over');
  }, { passive: true });
  grid.addEventListener('pointerleave', hide);
  grid.addEventListener('pointerdown', hide);
  window.addEventListener('scroll', hide, { passive: true });
  window.addEventListener('blur', hide);
  document.addEventListener('keydown', hide);
}

export function initMotion() {
  intro();
  for (const row of document.querySelectorAll('.section-top, .profile, .contact')) stage(row.children);
  stage(document.querySelectorAll('.copyright'));
  cursor();
  reduce.addEventListener('change', () => {
    $('#intro')?.remove();
    if (reduce.matches) for (const effect of active) effect.cancel();
    parallax();
  });
}

export function parallax() {
  const y = reduce.matches || innerWidth < 851 ? 0 : Math.min(scrollY, innerHeight) * .095;
  $('#cover').style.transform = y > 0 ? 'translateY(' + y.toFixed(1) + 'px)' : '';
}

// Satu pewaktu untuk indikator dan pergantian foto.
export function createSlideshow() {
  const cover = $('#cover');
  const controls = $('.slider');
  const playback = $('#playback');
  const preview = $('#next-frame');
  const progress = $('.track span');
  const pad = n => String(n).padStart(2, '0');
  let items = [], index = 0, interval, clock, zoom, incoming;
  let visible = true, paused = reduce.matches;
  let request = 0;
  const running = () => !paused && visible && !document.hidden && !document.querySelector('dialog[open]');

  function sync() {
    for (const anim of [clock, zoom]) {
      if (!anim || anim.playState === 'finished') continue;
      if (running()) anim.play();
      else anim.pause();
    }
    playback.classList.toggle('paused', paused);
    playback.title = paused ? 'Putar tayangan' : 'Jeda tayangan';
    playback.setAttribute('aria-label', playback.title);
    $('.slide-info').setAttribute('aria-live', paused ? 'polite' : 'off');
  }

  function startClock() {
    if (clock) clock.onfinish = null;
    clock?.cancel();
    zoom?.cancel();
    if (items.length < 2 || !progress.animate) return;
    // Saat gerakan dikurangi, putar hanya atas permintaan, tanpa zoom atau bilah berjalan.
    clock = progress.animate(reduce.matches ? [{ opacity: 1 }, { opacity: 1 }] :
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: interval, fill: 'both' });
    clock.onfinish = () => advance(1);
    const img = cover.querySelector('.current img');
    zoom = img && !reduce.matches ? img.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.054)' }],
      { duration: interval + 1100, fill: 'both' }) : null;
    sync();
  }

  function advance(step) {
    if (!items.length) return;
    index = (index + step + items.length) % items.length;
    const item = items[index];
    const token = ++request;
    if (clock) {
      clock.onfinish = null;
      clock.cancel();
      clock = null;
    }
    const frame = document.createElement('div');
    frame.className = 'current';
    frame.dataset.scene = item.id || 'hero';
    const img = new Image();
    img.alt = item.imageAlt || item.alt;
    img.draggable = false;
    frame.append(img);

    function ready() {
      if (request !== token) return;
      incoming?.finish();
      cover.querySelector('.outgoing')?.remove();
      const old = cover.querySelector('.current');
      if (old) {
        old.className = 'outgoing';
        old.setAttribute('aria-hidden', 'true');
        const previous = old.querySelector('img');
        if (previous && zoom) previous.style.transform = getComputedStyle(previous).transform;
      } else cover.replaceChildren();
      cover.append(frame);
      if (old && !reduce.matches && frame.animate && visible && !document.hidden) {
        incoming = frame.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1050, easing: 'ease-in-out' });
        const transition = incoming;
        transition.onfinish = transition.oncancel = () => {
          old.remove();
          if (transition === incoming) incoming = null;
        };
      } else old?.remove();
      const next = items[(index + 1) % items.length];
      const thumb = new Image();
      thumb.alt = '';
      thumb.draggable = false;
      thumb.onerror = () => { if (thumb.isConnected) preview.hidden = true; };
      thumb.src = next.imageUrl;
      preview.querySelector('span').replaceChildren(thumb);
      preview.hidden = items.length < 2;
      preview.setAttribute('aria-label', 'Tampilkan foto berikutnya, ' + next.category);
      $('#category').textContent = item.category || '';
      $('.slide-count b').textContent = pad(index + 1);
      enter($('.slide-info'), { opacity: .4, transform: 'translateY(5px)' }, 320);
      startClock();
    }

    img.onload = ready;
    img.onerror = () => {
      const notice = document.createElement('div');
      notice.className = 'missing';
      notice.textContent = 'Foto tidak tersedia';
      const retry = document.createElement('button');
      retry.className = 'text-link';
      retry.textContent = 'Coba lagi';
      retry.onclick = () => advance(0);
      notice.append(retry);
      img.replaceWith(notice);
      ready();
    };
    img.src = item.imageUrl;
  }

  function configure(hero, photos) {
    items = [hero, ...hero.slides.map(id => id === 'hero' ? hero.wedding : photos.find(item => item.id === id)).filter(Boolean)];
    interval = hero.slideDuration || 8000;
    controls.hidden = items.length < 2;
    $('#total').textContent = pad(items.length);
    index = 0;
    advance(0);
  }

  playback.onclick = () => { paused = !paused; sync(); };
  $('#back').onclick = () => advance(-1);
  preview.onclick = () => advance(1);
  $('#forward').onclick = () => advance(1);
  controls.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      advance(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  reduce.addEventListener('change', () => {
    paused = true;
    incoming?.finish();
    startClock();
  });
  document.addEventListener('visibilitychange', sync);
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', sync);
    dialog.addEventListener('focusin', sync);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      // Sisakan ruang untuk bilah navigasi tetap yang menutupi tepi sampul.
      visible = entry.isIntersecting && entry.intersectionRatio >= .02;
      sync();
    }, { rootMargin: '-80px 0px 0px', threshold: .02 }).observe($('#hero'));
  }
  return { configure, advance };
}
