/* Small date helpers. Dates are handled at local noon so that a
   timezone offset can never push the day to yesterday or tomorrow. */

export function parseDate(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d, 12, 0, 0);
  if (Number.isNaN(dt.getTime())) return null;
  return dt;
}

export function yearsSince(iso, now = new Date()) {
  const dt = parseDate(iso);
  if (!dt) return 0;
  let years = now.getFullYear() - dt.getFullYear();
  const monthDiff = now.getMonth() - dt.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dt.getDate())) years -= 1;
  return Math.max(0, years);
}

export function daysSince(iso, now = new Date()) {
  const dt = parseDate(iso);
  if (!dt) return 0;
  const diff = now.getTime() - dt.getTime();
  return Math.max(0, Math.floor(diff / 86400000));
}

export function formatLongDate(iso) {
  const dt = parseDate(iso);
  if (!dt) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dt);
}
