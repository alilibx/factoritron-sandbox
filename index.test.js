const test = require('node:test');
const assert = require('node:assert');
const { add } = require('./index.js');

test('add', () => {
  assert.strictEqual(add(1, 2), 3);
});

test('sub', () => {
  assert.strictEqual(require('./index.js').sub(3, 2), 1);
});
