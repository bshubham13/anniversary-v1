/* Payload ↔ URL codec.
   Everything the receiver sees travels in the link itself:
   base64url(JSON) in the `e` query parameter. No backend, no storage. */

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
  const bin = atob(b64 + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/* Keep only the fields the experience uses, and clamp their size. */
export function normalizePayload(data) {
  if (!data || typeof data !== 'object') return null;
  const a = clean(data.a, 30);
  const b = clean(data.b, 30);
  const m = clean(data.m, 1200);
  if (!a || !b || !m) return null;

  let d = clean(data.d, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) d = '';
  const y = Math.max(0, Math.min(99, Number(data.y) || 0));

  return { a, b, d, y, m };
}

export function encodePayload(payload) {
  const cleanPayload = normalizePayload(payload);
  const json = JSON.stringify(cleanPayload || payload);
  return toBase64Url(encoder.encode(json));
}

export function decodePayload(code) {
  try {
    const data = JSON.parse(decoder.decode(fromBase64Url(code)));
    return normalizePayload(data);
  } catch {
    return null;
  }
}
