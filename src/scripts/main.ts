/* Site behaviour: mobile menu, enquiry pop-up, lead forms → Google Sheets,
 * gated floor plans, lightbox, tabs, click-to-load map, cookie banner, GA4 events.
 * Text and settings live in src/data/content.ts; nothing here needs editing. */
import { leads } from '../data/content';

type Gtag = (...args: unknown[]) => void;
const gtag: Gtag = (...args) => {
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
  if (typeof w.gtag === 'function') w.gtag(...args);
  // Mirror events to the dataLayer as plain objects so Google Tag Manager can use them as triggers
  if (args[0] === 'event' && typeof args[1] === 'string' && w.dataLayer) {
    w.dataLayer.push({ event: args[1], ...((args[2] as object) || {}) });
  }
};

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

const LEAD_KEY = 'cm_lead';
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

/* ---------- Header: shadow on scroll + mobile menu ---------- */
const header = $('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const menuBtn = $<HTMLButtonElement>('[data-menu-toggle]');
const nav = $('#main-nav');
const closeMenu = () => {
  nav?.classList.remove('is-open');
  menuBtn?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
};
menuBtn?.addEventListener('click', () => {
  const open = !nav?.classList.contains('is-open');
  nav?.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
});
$$('[data-nav-link]').forEach((a) => a.addEventListener('click', closeMenu));

/* ---------- Dialog helpers ---------- */
const modal = $<HTMLDialogElement>('#enquiry-modal');
const modalForm = $<HTMLFormElement>('#modal-form');

function openDialog(d: HTMLDialogElement | null) {
  if (!d || d.open) return;
  if (typeof d.showModal === 'function') d.showModal();
  else d.setAttribute('open', '');
  document.body.classList.add('dialog-open');
}
function closeDialog(d: HTMLDialogElement | null) {
  if (!d) return;
  if (typeof d.close === 'function') d.close();
  else d.removeAttribute('open');
}
$$<HTMLDialogElement>('dialog').forEach((d) => {
  d.addEventListener('close', () => document.body.classList.remove('dialog-open'));
  // close when clicking the backdrop
  d.addEventListener('click', (e) => { if (e.target === d) closeDialog(d); });
});
$$('[data-close-dialog]').forEach((b) =>
  b.addEventListener('click', () => closeDialog(b.closest('dialog') as HTMLDialogElement)),
);

/* ---------- Enquiry pop-up ---------- */
let popupShown = false;
function openEnquiry(source: string) {
  if (modalForm) modalForm.dataset.source = source;
  popupShown = true;
  openDialog(modal);
  gtag('event', 'enquiry_open', { source });
  window.setTimeout(() => $<HTMLInputElement>('input[name="name"]', modalForm ?? document)?.focus(), 60);
}
$$('[data-open-enquiry]').forEach((el) =>
  el.addEventListener('click', () => openEnquiry(el.dataset.source || 'Button')),
);
const delay = Number(modal?.dataset.popupDelay || 0);
if (delay > 0 && !store.get(LEAD_KEY) && !sessionStorage.getItem('cm_popup')) {
  window.setTimeout(() => {
    if (!popupShown && !document.querySelector('dialog[open]')) {
      sessionStorage.setItem('cm_popup', '1');
      openEnquiry('Auto Popup');
    }
  }, delay * 1000);
}

/* ---------- Gated floor plans: always blurred; any click on a card opens the pop-up ---------- */
$$('[data-plan-gate]').forEach((card) =>
  card.addEventListener('click', () => openEnquiry(`Floor Plan: ${card.dataset.planGate}`)),
);

/* ---------- Lead forms → Google Sheets ---------- */
const PHONE_RE = /^(\+?91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function utmParams(): Record<string, string> {
  // Keep first-touch UTM/click IDs for the whole visit
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
  const qs = new URLSearchParams(location.search);
  let saved: Record<string, string> = {};
  try { saved = JSON.parse(sessionStorage.getItem('cm_utm') || '{}'); } catch { /* ignore */ }
  keys.forEach((k) => { const v = qs.get(k); if (v) saved[k] = v; });
  try { sessionStorage.setItem('cm_utm', JSON.stringify(saved)); } catch { /* ignore */ }
  return saved;
}
const utm = utmParams();

function setError(input: HTMLInputElement | null, msg: string) {
  if (!input) return;
  const field = input.closest('.field');
  field?.classList.toggle('has-error', !!msg);
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  let err = field?.querySelector<HTMLElement>('.field-error');
  if (msg && field && !err) {
    err = document.createElement('span');
    err.className = 'field-error';
    err.id = `${input.id}-error`;
    field.appendChild(err);
    input.setAttribute('aria-describedby', err.id);
  }
  if (err) err.textContent = msg;
}

$$<HTMLFormElement>('[data-lead-form]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = $('.form-status', form);
    const btn = $<HTMLButtonElement>('button[type="submit"]', form);
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').replace(/[\s()-]/g, '');
    const email = String(data.get('email') || '').trim();

    // Validation
    let ok = true;
    const nameEl = $<HTMLInputElement>('[name="name"]', form);
    const phoneEl = $<HTMLInputElement>('[name="phone"]', form);
    const emailEl = $<HTMLInputElement>('[name="email"]', form);
    const consentEl = $<HTMLInputElement>('[name="consent"]', form);
    setError(nameEl, name.length >= 2 ? '' : 'Please enter your name');
    setError(phoneEl, PHONE_RE.test(phone) ? '' : 'Enter a valid 10-digit mobile number');
    setError(emailEl, !email || EMAIL_RE.test(email) ? '' : 'Enter a valid email');
    if (name.length < 2 || !PHONE_RE.test(phone) || (email && !EMAIL_RE.test(email))) ok = false;
    if (consentEl && !consentEl.checked) {
      ok = false;
      if (status) status.textContent = 'Please accept the consent to continue.';
    }
    if (!ok) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    // Honeypot: silently pretend success for bots
    if (String(data.get('website') || '')) {
      form.reset();
      return;
    }

    const payload = new URLSearchParams({
      name,
      phone,
      email,
      interest: String(data.get('interest') || ''),
      budget: String(data.get('budget') || ''),
      message: String(data.get('message') || ''),
      source: form.dataset.source || 'Website',
      page: location.href.split('#')[0],
      referrer: document.referrer,
      utm_source: utm.utm_source || '',
      utm_medium: utm.utm_medium || '',
      utm_campaign: utm.utm_campaign || '',
      utm_term: utm.utm_term || '',
      utm_content: utm.utm_content || '',
      gclid: utm.gclid || '',
      fbclid: utm.fbclid || '',
      consent: consentEl?.checked ? 'yes' : 'no',
      submitted_at: new Date().toISOString(),
    });

    if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent || ''; btn.textContent = 'Sending…'; }
    if (status) { status.textContent = ''; status.classList.remove('is-error', 'is-success'); }

    try {
      if (leads.endpoint.includes('XXXXXXXX')) {
        console.warn('[Lead form] leads.endpoint is still a placeholder: set it in src/data/content.ts. Payload:', Object.fromEntries(payload));
      } else {
        // Apps Script web apps do not return CORS headers, so we send "no-cors".
        // The request still reaches the script and the row is written.
        await fetch(leads.endpoint, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
          body: payload.toString(),
        });
      }
      store.set(LEAD_KEY, '1');
      gtag('event', 'generate_lead', { form_source: form.dataset.source, interest: payload.get('interest') });
      const adsLead = (window as unknown as { cmAdsLead?: string }).cmAdsLead;
      if (adsLead) gtag('event', 'conversion', { send_to: adsLead });
      form.reset();
      if (status) { status.textContent = leads.successMessage; status.classList.add('is-success'); }
      const redirect = form.dataset.redirect;
      if (redirect) {
        window.location.href = redirect;
      } else if (form.closest('dialog')) {
        window.setTimeout(() => closeDialog(form.closest('dialog') as HTMLDialogElement), 1800);
      }
    } catch (err) {
      console.error(err);
      if (status) { status.textContent = leads.errorMessage; status.classList.add('is-error'); }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || 'Submit'; }
    }
  });

  // Clear error as user types
  $$<HTMLInputElement>('input', form).forEach((i) =>
    i.addEventListener('input', () => i.closest('.field')?.classList.contains('has-error') && setError(i, '')),
  );
});

/* ---------- Lightbox (gallery, plans, map) ---------- */
const lb = $<HTMLDialogElement>('#lightbox');
const lbImg = $<HTMLImageElement>('[data-lb-img]');
const lbCap = $('[data-lb-caption]');
const lbOpen = $<HTMLAnchorElement>('[data-lb-open]');
let lbItems: HTMLElement[] = [];
let lbIndex = 0;

function showLb(i: number) {
  if (!lbItems.length || !lbImg) return;
  lbIndex = (i + lbItems.length) % lbItems.length;
  const item = lbItems[lbIndex];
  const src = item.dataset.src || '';
  lbImg.src = src;
  lbImg.alt = item.querySelector('img')?.alt || item.dataset.caption || '';
  if (lbCap) lbCap.textContent = item.dataset.caption || '';
  if (lbOpen) lbOpen.href = src;
  lb?.classList.toggle('single', lbItems.length < 2);
}
$$('[data-lightbox-item]').forEach((item) => {
  item.addEventListener('click', () => {
    const group = item.closest('[data-lightbox-group]');
    lbItems = group ? $$('[data-lightbox-item]', group) : [item];
    showLb(lbItems.indexOf(item));
    openDialog(lb);
    gtag('event', 'view_image', { image: item.dataset.caption });
  });
});
$('[data-lb-prev]')?.addEventListener('click', () => showLb(lbIndex - 1));
$('[data-lb-next]')?.addEventListener('click', () => showLb(lbIndex + 1));
lb?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
  if (e.key === 'ArrowRight') showLb(lbIndex + 1);
});
// swipe on touch devices
let touchX = 0;
lb?.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lb?.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 60 && lb.querySelector('.lb-scroll')!.scrollWidth <= window.innerWidth) showLb(lbIndex + (dx < 0 ? 1 : -1));
});

/* ---------- Tabs (plans) ---------- */
const tabs = $$<HTMLButtonElement>('[data-tab]');
function selectTab(t: HTMLButtonElement) {
  tabs.forEach((x) => {
    const on = x === t;
    x.setAttribute('aria-selected', String(on));
    x.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(x.getAttribute('aria-controls') || '');
    if (panel) panel.hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

/* ---------- Click-to-load Google Map (keeps the page fast) ---------- */
$$('[data-map-embed]').forEach((box) => {
  box.querySelector('button')?.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = box.dataset.src || '';
    iframe.title = 'Google Map: Codename Monopoly location';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    box.replaceChildren(iframe);
    gtag('event', 'map_load');
  });
});

/* ---------- Outbound click tracking (call / WhatsApp / email / directions) ---------- */
$$('[data-track]').forEach((el) =>
  el.addEventListener('click', () => gtag('event', el.dataset.track!, { link_url: (el as HTMLAnchorElement).href })),
);

/* ---------- Cookie banner ---------- */
const banner = $('[data-cookie-banner]');
if (banner && !store.get('cm_consent')) banner.hidden = false;
$$('[data-cookie]').forEach((b) =>
  b.addEventListener('click', () => {
    const v = b.dataset.cookie === 'granted' ? 'granted' : 'denied';
    store.set('cm_consent', v);
    gtag('consent', 'update', { analytics_storage: v, ad_storage: v, ad_user_data: v, ad_personalization: v });
    const clarity = (window as unknown as { clarity?: (...a: unknown[]) => void }).clarity;
    if (typeof clarity === 'function') clarity('consentv2', { ad_Storage: v, analytics_Storage: v });
    if (banner) banner.hidden = true;
  }),
);
