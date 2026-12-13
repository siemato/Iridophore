import assert from 'node:assert/strict';
import { test } from 'node:test';

import { Decimal } from '../src/math/decimal.ts';
import { Rational } from '../src/math/rational.ts';
import { Welford, exactMean, exactSum, exactVariance } from '../src/math/stats.ts';

test('Rational is exact for decimal arithmetic', () => {
  const sum = Rational.parse('0.1').add(Rational.parse('0.2'));
  assert.equal(sum.toString(), '3/10');
  assert.equal(sum.toDecimal(10), '0.3000000000');
  assert.equal(Rational.parse('-1.25').toString(), '-5/4');
});

test('Rational.fromNumber recovers the exact binary64 value', () => {
  assert.equal(Rational.fromNumber(0.5).toString(), '1/2');
  assert.equal(Rational.fromNumber(0.1).toString(), '3602879701896397/36028797018963968');
  assert.equal(Rational.fromNumber(-2).toString(), '-2');
});

test('Rational toDecimal rounds half to even', () => {
  assert.equal(Rational.of(1n, 2n).toDecimal(0), '0');
  assert.equal(Rational.of(3n, 2n).toDecimal(0), '2');
  assert.equal(Rational.of(5n, 2n).toDecimal(0), '2');
  assert.equal(Rational.of(7n, 2n).toDecimal(0), '4');
  assert.equal(Rational.of(1n, 8n).toDecimal(2), '0.12');
  assert.equal(Rational.of(1n, 3n).toDecimal(5), '0.33333');
  assert.equal(Rational.of(2n, 3n).toDecimal(5), '0.66667');
  assert.equal(Rational.of(-2n, 3n).toDecimal(2), '-0.67');
});

test('Decimal avoids binary floating point drift', () => {
  let naive = 0;
  for (let i = 0; i < 10; i += 1) naive += 0.1;
  assert.notEqual(naive, 1);

  let precise = new Decimal(0);
  for (let i = 0; i < 10; i += 1) precise = precise.plus('0.1');
  assert.equal(precise.toString(), '1');
});

test('exactSum and exactMean stay exact', () => {
  assert.equal(exactSum([0.5, 0.25]).toString(), '3/4');
  assert.equal(exactMean([1, 2, 3, 4].map((value) => Rational.of(value))).toString(), '5/2');
});

test('exactVariance matches hand-computed values', () => {
  const values = [1, 2, 3, 4, 5].map((value) => Rational.of(value));
  assert.equal(exactVariance(values).toString(), '2');
  assert.equal(exactVariance(values, 1).toString(), '5/2');
  assert.equal(
    exactVariance([Rational.of(1n, 10n), Rational.of(2n, 10n), Rational.of(3n, 10n)]).toString(),
    '1/150',
  );
});

test('Welford is stable and exact for decimal-friendly inputs', () => {
  const stats = new Welford();
  for (const value of [0.1, 0.2, 0.3]) stats.push(value);
  assert.equal(stats.mean.toString(), '0.2');

  const wide = new Welford();
  for (const value of [1, 2, 3, 4, 5]) wide.push(value);
  assert.equal(wide.mean.toString(), '3');
  assert.equal(wide.variance().toString(), '2');
  assert.equal(wide.variance(1).toString(), '2.5');

  const offset = new Welford();
  for (let value = 1_000_000_001; value <= 1_000_000_005; value += 1) offset.push(value);
  assert.equal(offset.mean.toString(), '1000000003');
  assert.equal(offset.variance().toString(), '2');
});
