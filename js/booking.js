import { PORTFOLIO_ITEMS, instagramProfile } from './data.js';

const $ = selector => document.querySelector(selector);
const pad = n => String(n).padStart(2, '0');

function today() {
  const date = new Date();
  return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-');
}

function describeDate(value) {
  if (!value) return '';
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day, 12).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export function createBooking({ el, photo, openDialog, getStudio }) {
  const dialog = $('#inquiry');
  const date = $('#session-date');
  const venue = $('#venue');
  const message = $('#message');
  const send = $('#send');
  const feedback = $('#feedback');
  const title = $('#dialog-title');
  const drafts = new Map();
  let pkg, draft, number, hasWA, profile;

  function validate() {
    date.min = today();
    const invalid = date.validity.badInput || date.validity.rangeUnderflow;
    const problem = date.validity.rangeUnderflow
      ? 'Tanggal sesi sudah lewat. Pilih hari ini atau sesudahnya.'
      : invalid ? 'Lengkapi tanggal sesi atau kosongkan kolom ini.' : '';
    $('#date-error').textContent = problem;
    date.setAttribute('aria-invalid', String(invalid));
    const valid = !invalid && Boolean(message.value.trim());
    $('#copy').disabled = !valid;
    if (send.hidden || !valid) {
      send.removeAttribute('href');
      send.setAttribute('aria-disabled', 'true');
      return valid;
    }
    send.removeAttribute('aria-disabled');
    send.href = hasWA ? 'https://wa.me/' + number + '?text=' + encodeURIComponent(message.value)
      : profile.url;
    return true;
  }

  // Hanya perbarui baris buatan situs yang masih utuh. Tulisan bebas tidak diganti.
  function revise(field, label, value) {
    const before = draft[field];
    const next = value ? label + value : '';
    if (before === next) return;
    const lines = message.value.split('\n');
    const i = before ? lines.lastIndexOf(before) : -1;
    if (i >= 0) {
      if (next) lines[i] = next;
      else lines.splice(i, 1);
    } else if (next) lines.push(next);
    message.value = lines.join('\n');
    draft[field] = next;
  }

  function update() {
    date.min = today();
    const day = date.validity.valid ? describeDate(date.value) : '';
    const place = venue.value.trim();
    $('#session-plan').textContent = (day || 'Tanggal belum dipilih') + ' · ' + (place || 'Lokasi belum diisi');
    revise('dateLine', 'Tanggal sesi: ', day);
    revise('placeLine', 'Lokasi: ', place);
    draft.date = date.value;
    draft.venue = venue.value;
    remember();
  }

  function remember() {
    draft.message = message.value;
    feedback.textContent = message.value.trim() ? '' : 'Tulis pesan sebelum melanjutkan.';
    validate();
  }

  function showDetails(details, focus = true) {
    $('#inclusions').hidden = !details;
    $('#planner').hidden = details;
    $('#back-detail').hidden = !pkg;
    title.textContent = details ? 'Detail paket' : 'Rencanakan sesi';
    dialog.scrollTop = 0;
    if (focus) title.focus({ preventScroll: true });
  }

  function book(trigger, choice = null, details = false) {
    pkg = choice;
    const studio = getStudio();
    const custom = trigger.dataset.inquiry === 'custom';
    const subject = pkg?.name || (custom ? 'Paket khusus' : 'Cek Jadwal');
    const art = PORTFOLIO_ITEMS.find(item => item.id === pkg?.photo);
    dialog.dataset.key = pkg?.id || 'general';
    photo($('.booking-photo'), art?.imageUrl || studio.hero.imageUrl, art?.alt || studio.hero.imageAlt,
      { backup: studio.hero.imageUrl });
    $('#subject').textContent = subject;
    $('#quote-price').textContent = pkg ? pkg.priceNote + ' ' + pkg.price : studio.domicileShort;
    $('#feature-list').replaceChildren(...(pkg?.features || []).map(line => el('li', line)));
    $('#tag').textContent = pkg?.tagline || '';
    $('#session-description').textContent = pkg
      ? [subject, 'mulai ' + pkg.price, pkg.duration, pkg.edited + ' foto edit'].join(' · ')
      : custom ? 'Konsultasi paket khusus' : 'Pertanyaan ketersediaan jadwal';
    number = studio.whatsappNumber?.trim() || '';
    hasWA = /^[1-9]\d{8,14}$/.test(number) && number !== '6281234567890';
    profile = instagramProfile(studio);
    send.hidden = !hasWA && !profile;
    $('#send span').textContent = hasWA ? 'Buka WhatsApp' : profile ? 'Buka Instagram' : '';
    const guide = $('#guide');
    if (hasWA) guide.textContent = 'Kirim pertanyaan lewat WhatsApp. Studio akan mengonfirmasi jadwal dan harga.';
    else if (profile) guide.textContent = 'Salin pesan lalu kirim lewat DM ' + profile.handle + '. Jadwal dan harga perlu dikonfirmasi oleh studio.';
    else guide.textContent = 'Anda bisa menyunting dan menyalin draf ini. Demo ini tidak mengirim pesan atau memesan jadwal.';

    // Draf disimpan di memori tab per paket dan hilang saat halaman dimuat ulang.
    if (!drafts.has(subject)) {
      const greeting = pkg
        ? 'Halo, saya tertarik dengan ' + subject + ' (mulai ' + pkg.price + '). Boleh cek jadwal dan rincian biayanya?'
        : custom ? studio.customPackageWaMessage : studio.defaultWaMessage;
      drafts.set(subject, { message: greeting, date: '', venue: '', dateLine: '', placeLine: '' });
    }
    draft = drafts.get(subject);
    date.value = draft.date;
    venue.value = draft.venue;
    message.value = draft.message;
    update();
    showDetails(details, false);
    openDialog(dialog, trigger);
  }

  $('#proceed').onclick = () => showDetails(false);
  $('#back-detail').onclick = () => showDetails(true);
  date.oninput = date.onchange = venue.oninput = update;
  date.onfocus = () => { date.min = today(); };
  message.oninput = remember;
  send.onclick = event => { if (send.hidden || !validate()) event.preventDefault(); };
  $('#copy').onclick = async () => {
    if (!validate()) return;
    const value = message.value;
    try {
      await navigator.clipboard.writeText(value);
      if (message.value === value) feedback.textContent = 'Draf pesan disalin.';
    } catch {
      message.focus();
      message.select();
      feedback.textContent = 'Teks dipilih. Gunakan perintah Salin di perangkat Anda.';
    }
  };
  for (const trigger of document.querySelectorAll('[data-inquiry]')) trigger.onclick = () => book(trigger);
  return book;
}
