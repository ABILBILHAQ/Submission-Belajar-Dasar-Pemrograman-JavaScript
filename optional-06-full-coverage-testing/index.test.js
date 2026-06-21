import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('Menjumlahkan dua bilangan positif', () => {
    assert.strictEqual(sum(2, 3), 5);
});

test('Menjumlahkan dengan nilai 0', () => {
    assert.strictEqual(sum(0, 5), 5);
});

test('Jika parameter pertama bukan number', () => {
    assert.strictEqual(sum('2', 3), 0);
});

test('Jika parameter kedua bukan number', () => {
    assert.strictEqual(sum(2, '3'), 0);
});

test('Jika kedua parameter bukan number', () => {
    assert.strictEqual(sum('2', '3'), 0);
});

test('Jika parameter pertama negatif', () => {
    assert.strictEqual(sum(-2, 3), 0);
});

test('Jika parameter kedua negatif', () => {
    assert.strictEqual(sum(2, -3), 0);
});

test('Jika kedua parameter negatif', () => {
    assert.strictEqual(sum(-2, -3), 0);
});