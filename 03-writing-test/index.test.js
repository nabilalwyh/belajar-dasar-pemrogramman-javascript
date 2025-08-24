import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum function should return the correct result', () => {
  // Uji penjumlahan positif
  assert.strictEqual(sum(2, 3), 5);

  // Uji penjumlahan negatif
  assert.strictEqual(sum(-2, -3), -5);

  // Uji penjumlahan dengan nol
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(5, 0), 5);

  // Uji penjumlahan campuran positif dan negatif
  assert.strictEqual(sum(-2, 3), 1);
});
