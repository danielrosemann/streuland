const { test } = require('node:test');
const assert = require('node:assert/strict');
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
const InviteRepository = require('../src/invitations/InviteRepository');
const InviteCode = require('../src/invitations/InviteCode');
const validateInvitation = require('../src/api/auth/validate-invitation');
const SignupService = require('../src/auth/SignupService');

function mockRes() {
  return { statusCode: 0, _body: null, end(p) { this._body = p; } };
}

test('validate then sign up with the same repository', async () => {
  const repo = new InviteRepository();
  await repo.create(new InviteCode({ code: 'E2E1', owner: 'admin', maxUses: 1, roles: ['player'] }));
  const res = mockRes();
  await validateInvitation({ query: { code: 'E2E1' } }, res, repo);
  assert.equal(res.statusCode, 200);
  assert.equal(JSON.parse(res._body).valid, true);

  const out = await new SignupService(repo).signUpWithCode('E2E1', 'pw123');
  assert.ok(out.token);

  const res2 = mockRes();
  await validateInvitation({ query: { code: 'E2E1' } }, res2, repo);
  assert.equal(res2.statusCode, 410); // maxUses reached
  assert.equal(JSON.parse(res2._body).valid, false);
});
