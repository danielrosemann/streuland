// Minimal JWT utilities for MVP using HS256 (Node crypto only, no deps).
const crypto = require('crypto');

function b64url(buf) {
  return Buffer.from(buf).toString('base64url');
}

function parseExpiresIn(v) {
  if (v == null) return 3600;
  if (typeof v === 'number') return v;
  const m = /^(\d+)([smhd])$/.exec(String(v).trim());
  if (!m) throw new Error(`Unsupported expiresIn: ${v}`);
  return Number(m[1]) * { s: 1, m: 60, h: 3600, d: 86400 }[m[2]];
}

function signPayload(payload, secret, options = {}) {
  if (!secret) throw new Error('MissingJWTSecret');
  const now = Math.floor(Date.now() / 1000);
  const body = { ...payload, iat: now, exp: now + parseExpiresIn(options.expiresIn ?? '1h') };
  const head = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const data = `${head}.${b64url(JSON.stringify(body))}`;
  const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token, secret) {
  try {
    const [head, body, sig] = String(token).split('.');
    if (!head || !body || !sig) return null;
    const expected = crypto.createHmac('sha256', secret).update(`${head}.${body}`).digest();
    const given = Buffer.from(sig, 'base64url');
    if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (payload.exp != null && payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function hashPasswordPBKDF2(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 210000, 32, 'sha256').toString('hex');
}

module.exports = { signPayload, verifyToken, hashPasswordPBKDF2 };
