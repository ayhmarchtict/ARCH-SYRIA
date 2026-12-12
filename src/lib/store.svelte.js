import base from '../data/content.json';
import { dict } from './i18n.js';

const KEY = 'archtic-content-v2';
const LANG_KEY = 'archtic-lang';

const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
const clone = (v) => structuredClone(v);

export function validContent(d) {
  return !!d && typeof d === 'object' && d.settings && Array.isArray(d.services) &&
    Array.isArray(d.projects) && Array.isArray(d.categories) &&
    d.categories.every((c) => c && typeof c === 'object' && c.id);
}

let initial = clone(base);
try {
  const saved = read(KEY);
  if (saved) { const p = JSON.parse(saved); if (validContent(p)) initial = p; }
} catch { /* ignore broken drafts */ }

export const app = $state({
  lang: read(LANG_KEY) || (navigator.language?.startsWith('ar') ? 'ar' : 'en'),
  route: 'home',
  arg: '',
  content: initial,
});

export const t = (key) => dict[app.lang]?.[key] ?? dict.en[key] ?? key;

/** Localized field: f(item, 'name') reads name_ar or name_en with fallback. */
export const f = (o, key) => o?.[`${key}_${app.lang}`] || o?.[`${key}_en`] || o?.[`${key}_ar`] || '';

export const lines = (v) => String(v || '').split('\n').map((s) => s.trim()).filter(Boolean);

export const imgUrl = (path) => {
  const p = String(path || '').trim();
  if (!p) return '';
  if (/^(https?:|data:|blob:)/i.test(p)) return p;
  return import.meta.env.BASE_URL + p.replace(/^public\//, '').replace(/^\/+/, '');
};

export const projectImages = (p) => lines(p?.images || p?.image).map(imgUrl);

// Resized copies are created automatically by scripts/optimize-images.mjs:
//   images/photo.jpg  ->  images/photo-sm.webp (cards), -md.webp (gallery), -lg.webp (full screen)
export function imgVariant(path, size) {
  const p = String(path || '').trim();
  if (!p || /^(https?:|data:|blob:)/i.test(p)) return imgUrl(p);
  const clean = p.replace(/^public\//, '').replace(/^\/+/, '');
  const dot = clean.lastIndexOf('.');
  const base = dot > clean.lastIndexOf('/') ? clean.slice(0, dot) : clean;
  return `${import.meta.env.BASE_URL}${base}-${size}.webp`;
}

/** Every image of a project in all sizes: { src (original), sm, md, lg }. */
export const projectImageSet = (p) =>
  lines(p?.images || p?.image).map((path) => ({
    src: imgUrl(path),
    sm: imgVariant(path, 'sm'),
    md: imgVariant(path, 'md'),
    lg: imgVariant(path, 'lg'),
  }));

/** onerror handler: if a resized copy is missing, show the original instead. */
export function useOriginal(event) {
  const img = event.currentTarget;
  const original = img.dataset.src;
  if (original && !img.dataset.fallback) {
    img.dataset.fallback = '1';
    img.src = original;
  }
}
export const service = (id) => app.content.services.find((s) => s.id === id);
export const project = (id) => app.content.projects.find((p) => p.id === id);
export const category = (id) => app.content.categories.find((c) => c.id === id);
export const catName = (id) => { const c = category(id); return c ? c[app.lang] || c.en : ''; };

export function setLang(lang) {
  app.lang = lang;
  write(LANG_KEY, lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

export function parseHash() {
  const raw = decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'home';
  const i = raw.indexOf('-');
  app.route = i < 0 ? raw : raw.slice(0, i);
  app.arg = i < 0 ? '' : raw.slice(i + 1);
}

export function priceText(s) {
  if (s.price == null || s.price === '') return t('onRequest');
  const st = app.content.settings;
  let out = `$${s.price}`;
  const unit = f(s, 'unit');
  if (unit) out += ` / ${unit}`;
  if (st.showSyp && st.fx) out += `  ≈ ${Math.round(s.price * st.fx).toLocaleString()} SYP`;
  return out;
}

export const hasPrice = (s) => !(s.price == null || s.price === '');

export const waNumber = () => String(app.content.settings.whatsapp || '').replace(/\D/g, '');
export const waLink = (msg = '') => waNumber() ? `https://wa.me/${waNumber()}${msg ? `?text=${encodeURIComponent(msg)}` : ''}` : '';
export const safeUrl = (u) => (/^https:\/\//.test(u || '') ? u : '');

/* ---- editing helpers used by the content editor ---- */
export const saveDraft = () => write(KEY, JSON.stringify(app.content));
export function resetDraft() {
  try { localStorage.removeItem(KEY); } catch { /* noop */ }
  app.content = clone(base);
}
function download(data, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}
export const exportJson = () => download(app.content, 'content.json');
export const exportBackup = () => download(app.content, `content-backup-${new Date().toISOString().slice(0, 10)}.json`);
export async function importJsonFile(file) {
  const data = JSON.parse(await file.text());
  if (!validContent(data)) throw new Error('invalid');
  app.content = data;
  saveDraft();
}
