const { test } = require('node:test');
const assert = require('node:assert/strict');
const InviteRepository = require('../src/invitations/InviteRepository');

test('basic create/find/list', async () => {
  const repo = new InviteRepository();
  await repo.create({ code: 'ABC123', owner: 'admin', expiresAt: null, maxUses: 5, uses: 0, roles: ['player'] });
  assert.equal((await repo.find('ABC123')).code, 'ABC123');
  assert.ok((await repo.list({ owner: 'admin' })).length > 0);
  assert.equal(await repo.find('MISSING'), null);
});
