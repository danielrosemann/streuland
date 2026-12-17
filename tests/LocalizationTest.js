const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pickLocale } = require('../src/middleware/Localization');

test('defaults to en', () => assert.equal(pickLocale(null), 'en'));
test('prefers de when present', () => assert.equal(pickLocale('de, en;q=0.9'), 'de'));
