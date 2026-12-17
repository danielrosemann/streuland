const { test } = require('node:test');
const assert = require('node:assert/strict');
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
const SignupService = require('../src/auth/SignupService');
const InviteRepository = require('../src/invitations/InviteRepository');
const InviteCode = require('../src/invitations/InviteCode');
const { verifyToken } = require('../src/utils/JwtUtil');

test('expired and exhausted invites cannot sign up', async () => {
  const repo = new InviteRepository();
  await repo.create(new InviteCode({ code: 'OLD', owner: 'admin', expiresAt: '2000-01-01T00:00:00Z' }));
  await repo.create(new InviteCode({ code: 'FULL', owner: 'admin', maxUses: 1, uses: 1 }));
  const svc = new SignupService(repo);
  await assert.rejects(() => svc.signUpWithCode('OLD', 'pw'), /InviteNotUsable/);
  await assert.rejects(() => svc.signUpWithCode('FULL', 'pw'), /InviteNotUsable/);
  await assert.rejects(() => svc.signUpWithCode('NOPE', 'pw'), /InviteNotFound/);
});

test('happy path issues a verifiable token and counts the use', async () => {
  const repo = new InviteRepository();
  await repo.create(new InviteCode({ code: 'OK1', owner: 'admin', maxUses: 2, roles: ['player'] }));
  const svc = new SignupService(repo);
  const res = await svc.signUpWithCode('OK1', 'pw123');
  assert.equal(verifyToken(res.token, process.env.JWT_SECRET).sub, 'OK1');
  assert.equal((await repo.find('OK1')).uses, 1);
});
