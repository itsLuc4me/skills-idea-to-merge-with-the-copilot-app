export const STORAGE_KEY = 'mona-bookmarks';
export const COUNTER_KEY = 'mona-bookmarks-counter';

const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function normalizeUrl(input) {
  const trimmed = typeof input === 'string' ? input.trim() : '';
  if (!trimmed) throw new Error('Enter a URL.');

  const withProtocol = /^[a-z][a-z0-9+.-]*:/i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  const url = new URL(withProtocol);
  if (url.protocol !== 'http:' && url.protocol !== 'https:')
    throw new Error('Use an HTTP or HTTPS URL.');

  return url.href;
}

export function toBase62(value) {
  let number = Number.isSafeInteger(value) && value >= 0 ? value : 0;
  if (number === 0) return '0';

  let encoded = '';
  while (number > 0) {
    encoded = BASE62[number % 62] + encoded;
    number = Math.floor(number / 62);
  }
  return encoded;
}

export function nextSlug(counter) {
  return `mona-${toBase62(counter)}`;
}

export function isBookmark(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  if (typeof value.url !== 'string' || typeof value.slug !== 'string') return false;
  if (!/^mona-[0-9A-Za-z]+$/.test(value.slug)) return false;

  try {
    const url = new URL(value.url);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function loadBookmarks(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isBookmark);
  } catch {
    return [];
  }
}

export function formatBookmark(bookmark) {
  if (!isBookmark(bookmark)) return '';
  return `${bookmark.url} :: ${bookmark.slug}`;
}
