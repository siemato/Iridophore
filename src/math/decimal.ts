import { Decimal } from 'decimal.js';

/**
 * Global decimal configuration.
 *
 * 50 significant digits with half-even rounding is enough headroom that
 * intermediate decimal operations do not silently lose the precision the
 * caller asked for. Numbers passed as `number` are converted through their
 * shortest decimal representation; pass strings for exact decimal input.
 */
export const DECIMAL_PRECISION = 50;

Decimal.set({
  precision: DECIMAL_PRECISION,
  rounding: Decimal.ROUND_HALF_EVEN,
  toExpNeg: -40,
  toExpPos: 40,
});

export { Decimal };
export type Numeric = Decimal.Value;

/** Sum without binary floating point drift. */
export function sum(values: Iterable<Numeric>): Decimal {
  let total = new Decimal(0);
  for (const value of values) total = total.plus(value);
  return total;
}

/** Arithmetic mean in decimal arithmetic. */
export function mean(values: Iterable<Numeric>): Decimal {
  let total = new Decimal(0);
  let count = 0;
  for (const value of values) {
    total = total.plus(value);
    count += 1;
  }
  if (count === 0) throw new RangeError('mean of empty set');
  return total.dividedBy(count);
}
