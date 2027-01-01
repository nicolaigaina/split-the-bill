import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitBill } from './split.js';

const cents = (amount) => Math.round(amount * 100);
const sumCents = (shares) => shares.reduce((sum, share) => sum + cents(share), 0);

test('returns one share per person', () => {
  assert.equal(splitBill(60, 10, 4).length, 4);
});

test('splits an even bill into equal shares', () => {
  assert.deepEqual(splitBill(90, 0, 3), [30, 30, 30]);
});

test('100.00 with 0% tip and 3 people gives 33.34, 33.33, 33.33', () => {
  assert.deepEqual(splitBill(100, 0, 3), [33.34, 33.33, 33.33]);
});

test('gives leftover cents one each to the first people', () => {
  assert.deepEqual(splitBill(100.01, 0, 3), [33.34, 33.34, 33.33]);
});

test('adds the tip as a percentage of the bill', () => {
  assert.deepEqual(splitBill(50, 20, 2), [30, 30]);
});

test('rounds the total to the nearest cent, down', () => {
  // 10.01 + 12% = 11.2112
  assert.deepEqual(splitBill(10.01, 12, 1), [11.21]);
});

test('rounds the total to the nearest cent, up', () => {
  // 10.10 + 15% = 11.615
  assert.deepEqual(splitBill(10.1, 15, 1), [11.62]);
});

test('one person pays the whole total', () => {
  assert.deepEqual(splitBill(42.5, 10, 1), [46.75]);
});

test('handles more people than cents', () => {
  assert.deepEqual(splitBill(0.02, 0, 3), [0.01, 0.01, 0]);
});

test('a zero bill gives zero shares', () => {
  assert.deepEqual(splitBill(0, 15, 2), [0, 0]);
});

test('zero people gives no shares', () => {
  assert.deepEqual(splitBill(100, 10, 0), []);
});

test('shares add up to the total and differ by at most 1 cent', () => {
  for (const bill of [0.01, 0.3, 19.99, 100, 1234.57]) {
    for (const tip of [0, 12.5, 18, 20]) {
      for (let people = 1; people <= 12; people++) {
        const shares = splitBill(bill, tip, people);
        const label = `bill ${bill}, tip ${tip}, people ${people}`;
        const total = Math.round((cents(bill) * (100 + tip)) / 100);

        assert.equal(shares.length, people, label);
        assert.equal(sumCents(shares), total, label);
        const inCents = shares.map(cents);
        assert.ok(Math.max(...inCents) - Math.min(...inCents) <= 1, label);
      }
    }
  }
});
