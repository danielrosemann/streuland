const { test } = require('node:test');
const assert = require('node:assert/strict');
const validateInvitation = require('../src/api/auth/validate-invitation');
const InviteRepository = require('../src/invitations/InviteRepository');

function mockRes() {
  return { statusCode: 0, _body: null, end(p) { this._body = p; } };
}

test('validate invitation exists', async () => {
  const repo = new InviteRepository();
  await repo.create({ code: 'VALID123', owner: 'admin', roles: ['player'] });
  const res = mockRes();
  await validateInvitation({ query: { code: 'VALID123' } }, res, repo);
  assert.equal(res.statusCode, 200);
  assert.equal(JSON.parse(res._body).valid, true);
});

test('unknown code is 404 / valid:false', async () => {
  const res = mockRes();
  await validateInvitation({ query: { code: 'NOPE' } }, res, new InviteRepository());
  assert.equal(res.statusCode, 404);
  assert.equal(JSON.parse(res._body).valid, false);
});
