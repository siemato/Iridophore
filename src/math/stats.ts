import { Decimal, type Numeric } from './decimal.ts';
import { Rational } from './rational.ts';

/**
 * Welford's online algorithm in Decimal arithmetic.
 *
 * The naive (sum of squares - square of sum) formula catastrophically
 * cancels for values with a large offset; this one updates a running mean
 * and second moment and stays stable.
 */
export class Welford {
  #count = 0;
  #mean = new Decimal(0);
  #m2 = new Decimal(0);

  push(value: Numeric): this {
    const x = new Decimal(value);
    this.#count += 1;
    const delta = x.minus(this.#mean);
    this.#mean = this.#mean.plus(delta.dividedBy(this.#count));
    this.#m2 = this.#m2.plus(delta.times(x.minus(this.#mean)));
    return this;
  }

  get count(): number {
    return this.#count;
  }

  get mean(): Decimal {
    if (this.#count === 0) throw new RangeError('mean of empty set');
    return this.#mean;
  }

  /** Population variance by default; pass ddof = 1 for the sample variance. */
  variance(ddof = 0): Decimal {
    if (!Number.isInteger(ddof) || ddof < 0) {
      throw new RangeError(`ddof must be a non-negative integer, received ${ddof}`);
    }
    const denominator = this.#count - ddof;
    if (denominator <= 0) {
      throw new RangeError(`variance needs at least ${ddof + 1} values`);
    }
    return this.#m2.dividedBy(denominator);
  }

  stddev(ddof = 0): Decimal {
    return this.variance(ddof).sqrt();
  }
}

/** Exact sum of binary64 values (each is a dyadic rational). */
export function exactSum(values: Iterable<number | Rational>): Rational {
  let total = Rational.of(0n);
  for (const value of values) {
    total = total.add(value instanceof Rational ? value : Rational.fromNumber(value));
  }
  return total;
}

/** Exact arithmetic mean of rationals. */
export function exactMean(values: Iterable<Rational>): Rational {
  let total = Rational.of(0n);
  let count = 0n;
  for (const value of values) {
    total = total.add(value);
    count += 1n;
  }
  if (count === 0n) throw new RangeError('mean of empty set');
  return total.div(Rational.of(count));
}

/** Exact variance of rationals; population by default, ddof = 1 for sample. */
export function exactVariance(values: Iterable<Rational>, ddof = 0): Rational {
  if (!Number.isInteger(ddof) || ddof < 0) {
    throw new RangeError(`ddof must be a non-negative integer, received ${ddof}`);
  }
  const sample = [...values];
  const n = BigInt(sample.length);
  if (n - BigInt(ddof) <= 0n) {
    throw new RangeError(`variance needs at least ${ddof + 1} values`);
  }
  const mean = exactMean(sample);
  let sumSquares = Rational.of(0n);
  for (const value of sample) {
    const deviation = value.sub(mean);
    sumSquares = sumSquares.add(deviation.mul(deviation));
  }
  return sumSquares.div(Rational.of(n - BigInt(ddof)));
}
