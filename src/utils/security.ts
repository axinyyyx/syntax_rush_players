const HASH_SALT = 'syntax-rush-neu-v1::';

export function normalizeCallsign(input: string): string {
  return input.trim().replace(/\s+/g, ' ').slice(0, 24);
}

export function toUsernameKey(callsign: string): string {
  return normalizeCallsign(callsign)
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '');
}

/**
 * Deterministic 64-bit salted hash using Math.imul bit-mixing.
 * Produces a 16-character lowercase hex digest matching PlayerProgress.passwordHash.
 */
export function hashSecret(callsign: string, secret: string): string {
  const normalizedUser = toUsernameKey(callsign);
  const payload = `${HASH_SALT}${normalizedUser}:${secret}`;

  let h1 = 0xdeadbeef ^ payload.length;
  let h2 = 0x41c6ce57 ^ payload.length;

  for (let i = 0; i < payload.length; i++) {
    const ch = payload.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
    h1 = (h1 << 13) | (h1 >>> 19);
    h2 = (h2 << 11) | (h2 >>> 21);
  }

  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);

  const hi = (h2 >>> 0).toString(16).padStart(8, '0');
  const lo = (h1 >>> 0).toString(16).padStart(8, '0');
  return `${hi}${lo}`;
}

export function verifySecret(callsign: string, secret: string, expectedHash: string): boolean {
  if (!expectedHash) return false;
  return hashSecret(callsign, secret) === expectedHash;
}
