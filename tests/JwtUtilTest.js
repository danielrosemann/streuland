const { test } = require('node:test');
const assert = require('node:assert/strict');
const { signPayload, verifyToken, hashPasswordPBKDF2 } = require('../src/utils/JwtUtil');

test('sign/verify roundtrip keeps payload and sets exp', () => {
  const token = signPayload({ sub: 'ABC123', roles: ['player'] }, 's3cret', { expiresIn: '1h' });
  const payload = verifyToken(token, 's3cret');
  assert.equal(payload.sub, 'ABC123');
  assert.deepEqual(payload.roles, ['player']);
  assert.ok(payload.exp > payload.iat);
});

test('wrong secret and tampered token are rejected', () => {
  const token = signPayload({ sub: 'ABC123' }, 's3cret');
  assert.equal(verifyToken(token, 'other'), null);
  assert.equal(verifyToken(token.slice(0, -2) + 'xx', 's3cret'), null);
});

test('expired token is rejected', () => {
  const token = signPayload({ sub: 'ABC123' }, 's3cret', { expiresIn: -10 });
  assert.equal(verifyToken(token, 's3cret'), null);
});

test('password hash is deterministic per salt and differs across salts', () => {
  assert.equal(hashPasswordPBKDF2('pw', 'salt-a'), hashPasswordPBKDF2('pw', 'salt-a'));
  assert.notEqual(hashPasswordPBKDF2('pw', 'salt-a'), hashPasswordPBKDF2('pw', 'salt-b'));
});
