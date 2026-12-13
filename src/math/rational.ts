/**
 * Exact rational arithmetic on top of BigInt.
 *
 * Every value is kept in lowest terms with a positive denominator, so no
 * operation ever rounds. Converting a binary64 `number` with `fromNumber`
 * is exact: it recovers the rational value the double actually represents.
 */

function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const remainder = x % y;
    x = y;
    y = remainder;
  }
  return x;
}

function toBigInt(value: bigint | number): bigint {
  if (typeof value === 'bigint') return value;
  if (!Number.isInteger(value)) {
    throw new RangeError(`expected an integer, received ${value}`);
  }
  return BigInt(value);
}

export class Rational {
  readonly numerator: bigint;
  readonly denominator: bigint;

  private constructor(numerator: bigint, denominator: bigint) {
    this.numerator = numerator;
    this.denominator = denominator;
  }

  /** Create `numerator / denominator`, reduced to lowest terms. */
  static of(numerator: bigint | number, denominator: bigint | number = 1n): Rational {
    let n = toBigInt(numerator);
    let d = toBigInt(denominator);
    if (d === 0n) throw new RangeError('rational denominator must not be zero');
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    const divisor = gcd(n, d);
    return new Rational(n / divisor, d / divisor);
  }

  /** The exact rational value of a binary64 number (no decimal shortcut). */
  static fromNumber(value: number): Rational {
    if (!Number.isFinite(value)) {
      throw new RangeError(`cannot represent ${value} as a rational`);
    }
    if (Number.isInteger(value)) return Rational.of(BigInt(value));

    const view = new DataView(new ArrayBuffer(8));
    view.setFloat64(0, value, false);
    const bits = view.getBigUint64(0, false);
    const sign = bits >> 63n ? -1n : 1n;
    const exponent = Number((bits >> 52n) & 0x7ffn);
    const fraction = bits & ((1n << 52n) - 1n);
    const mantissa = exponent === 0 ? fraction : fraction | (1n << 52n);
    // value = mantissa * 2^exponent2
    const exponent2 = exponent === 0 ? -1074 : exponent - 1075;
    if (exponent2 >= 0) {
      return Rational.of(sign * (mantissa << BigInt(exponent2)));
    }
    return Rational.of(sign * mantissa, 1n << BigInt(-exponent2));
  }

  /** Parse `"3/4"`, `"-1.25"` or `"17"` exactly. */
  static parse(text: string): Rational {
    const trimmed = text.trim();
    const fraction = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(trimmed);
    if (fraction) {
      return Rational.of(BigInt(fraction[1] as string), BigInt(fraction[2] as string));
    }
    const decimal = /^([+-]?)(\d+)(?:\.(\d+))?$/.exec(trimmed);
    if (!decimal) throw new SyntaxError(`not a rational: ${text}`);
    const sign = decimal[1] === '-' ? -1n : 1n;
    const whole = BigInt(decimal[2] as string);
    const digits = decimal[3] ?? '';
    const scale = 10n ** BigInt(digits.length);
    return Rational.of(sign * (whole * scale + BigInt(digits || '0')), scale);
  }

  static sum(values: Iterable<Rational>): Rational {
    let total = Rational.of(0n);
    for (const value of values) total = total.add(value);
    return total;
  }

  get isZero(): boolean {
    return this.numerator === 0n;
  }

  get isInteger(): boolean {
    return this.denominator === 1n;
  }

  add(other: Rational): Rational {
    return Rational.of(
      this.numerator * other.denominator + other.numerator * this.denominator,
      this.denominator * other.denominator,
    );
  }

  sub(other: Rational): Rational {
    return Rational.of(
      this.numerator * other.denominator - other.numerator * this.denominator,
      this.denominator * other.denominator,
    );
  }

  mul(other: Rational): Rational {
    return Rational.of(this.numerator * other.numerator, this.denominator * other.denominator);
  }

  div(other: Rational): Rational {
    if (other.isZero) throw new RangeError('division by zero');
    return Rational.of(this.numerator * other.denominator, this.denominator * other.numerator);
  }

  neg(): Rational {
    return Rational.of(-this.numerator, this.denominator);
  }

  abs(): Rational {
    return this.numerator < 0n ? this.neg() : this;
  }

  inverse(): Rational {
    if (this.isZero) throw new RangeError('zero has no inverse');
    return Rational.of(this.denominator, this.numerator);
  }

  pow(exponent: bigint | number): Rational {
    const e = toBigInt(exponent);
    if (e === 0n) return Rational.of(1n);
    if (e < 0n) return this.inverse().pow(-e);
    return Rational.of(this.numerator ** e, this.denominator ** e);
  }

  /** -1, 0 or 1, exactly. */
  compare(other: Rational): -1 | 0 | 1 {
    const left = this.numerator * other.denominator;
    const right = other.numerator * this.denominator;
    return left < right ? -1 : left > right ? 1 : 0;
  }

  equals(other: Rational): boolean {
    return this.compare(other) === 0;
  }

  /**
   * Decimal expansion with `scale` fractional digits, rounded half to even.
   * Exact by construction: long division on the BigInt remainder.
   */
  toDecimal(scale = 20): string {
    if (!Number.isInteger(scale) || scale < 0) {
      throw new RangeError(`scale must be a non-negative integer, received ${scale}`);
    }
    const negative = this.numerator < 0n;
    const n = negative ? -this.numerator : this.numerator;
    const d = this.denominator;

    const integer = n / d;
    let remainder = n % d;
    const power = 10n ** BigInt(scale);
    let fraction = 0n;
    for (let i = 0; i < scale; i += 1) {
      remainder *= 10n;
      fraction = fraction * 10n + remainder / d;
      remainder %= d;
    }

    let scaled = integer * power + fraction;
    const twice = remainder * 2n;
    if (twice > d || (twice === d && scaled % 2n === 1n)) scaled += 1n;

    let text = scaled.toString();
    if (scale > 0) {
      text = text.padStart(scale + 1, '0');
      text = `${text.slice(0, -scale)}.${text.slice(-scale)}`;
    }
    return negative && scaled !== 0n ? `-${text}` : text;
  }

  /** Convenience conversion; prefer toDecimal when precision matters. */
  toNumber(): number {
    return Number(this.numerator) / Number(this.denominator);
  }

  toString(): string {
    return this.denominator === 1n
      ? this.numerator.toString()
      : `${this.numerator}/${this.denominator}`;
  }
}
