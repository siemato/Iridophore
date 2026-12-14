import { CURATED_SCHEMES } from './curated.ts';

export const SLOT_HUES = {
  red: 29.23,
  orange: 60.0,
  yellow: 109.77,
  green: 142.5,
  cyan: 195.0,
  blue: 264.05,
  violet: 300.0,
  magenta: 328.0,
} as const;

export type SlotName = keyof typeof SLOT_HUES;
export const SLOT_NAMES = Object.keys(SLOT_HUES) as SlotName[];

interface FamilyRange {
  label: string;
  lightness: readonly [number, number];
  chroma: readonly [number, number];
}

// Families shape lightness/chroma, never hue: every family keeps the same
// eight slot hues. Ranges are OKLCH (L 0..1, C 0..~0.37).
export const FAMILIES = {
  vibrant: { label: 'Vibrant', lightness: [0.55, 0.72], chroma: [0.16, 0.26] },
  muted: { label: 'Muted', lightness: [0.5, 0.7], chroma: [0.04, 0.09] },
  natural: { label: 'Natural', lightness: [0.42, 0.62], chroma: [0.06, 0.12] },
  neon: { label: 'Neon', lightness: [0.7, 0.88], chroma: [0.22, 0.33] },
  pastel: { label: 'Pastel', lightness: [0.82, 0.93], chroma: [0.05, 0.11] },
  deep: { label: 'Deep', lightness: [0.28, 0.44], chroma: [0.1, 0.18] },
} as const satisfies Record<string, FamilyRange>;

export type FamilyName = keyof typeof FAMILIES;
export const FAMILY_NAMES = Object.keys(FAMILIES) as FamilyName[];

export type FamilyFit =
  | 'fits'
  | 'too-colorful'
  | 'too-muted'
  | 'too-dark'
  | 'too-bright'
  | 'hue-drift';

export const FAMILY_FITS: readonly { value: FamilyFit; label: string }[] = [
  { value: 'fits', label: 'fits' },
  { value: 'too-colorful', label: 'too colorful' },
  { value: 'too-muted', label: 'too muted' },
  { value: 'too-dark', label: 'too dark' },
  { value: 'too-bright', label: 'too bright' },
  { value: 'hue-drift', label: 'hue drift' },
];

export type Harmony = 'harmonious' | 'clashes';

export const HARMONY_VALUES: readonly { value: Harmony; label: string }[] = [
  { value: 'harmonious', label: 'harmonious' },
  { value: 'clashes', label: 'clashes' },
];

export interface AuditSwatch {
  id: string;
  slot: SlotName;
  value: string;
  lightness: number;
  chroma: number;
  hue: number;
}

export interface AuditScheme {
  id: string;
  family: FamilyName;
  /** Set on hidden duplicate schemes used to measure self-consistency. */
  controlOf: string | null;
  /** Set on context variants: same target swatch, different neighbor. */
  variantOf: string | null;
  targetSlot: SlotName | null;
  swatches: AuditSwatch[];
}

export interface AuditDataset {
  version: 2;
  colorSpace: 'oklch';
  seed: number;
  schemes: AuditScheme[];
}

export interface AuditOptions {
  seed?: number;
  perFamily?: number;
  swatchesPerScheme?: number;
  controls?: number;
  variantGroups?: number;
  variantsPerGroup?: number;
  /** Use the hand-picked catalog instead of seeded generation. */
  curated?: boolean;
  /** How far outside the family range to push colors (0 = inside only). */
  divergence?: number;
  /** Fraction of schemes whose whole hue set is shifted away from its slots. */
  hueDriftShare?: number;
}

/** OKLCH is gamut-unbounded, so wide-gamut/HDR colors stay expressible. */
export function formatOklch(lightness: number, chroma: number, hue: number): string {
  return `oklch(${(lightness * 100).toFixed(2)}% ${chroma.toFixed(4)} ${hue.toFixed(2)})`;
}

function makeSwatch(
  schemeId: string,
  slot: SlotName,
  lightness: number,
  chroma: number,
  hue: number,
): AuditSwatch {
  return {
    id: `${schemeId}:${slot}`,
    slot,
    value: formatOklch(lightness, chroma, hue),
    lightness,
    chroma,
    hue,
  };
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function isOutsideFamily(swatch: AuditSwatch, range: FamilyRange): boolean {
  return (
    swatch.lightness < range.lightness[0] ||
    swatch.lightness > range.lightness[1] ||
    swatch.chroma < range.chroma[0] ||
    swatch.chroma > range.chroma[1]
  );
}

/** 0–3 colors may leave the family; 2 is typical and 3 is occasional. */
function allowedOutliers(rng: () => number): number {
  const roll = rng();
  if (roll < 0.25) return 0;
  if (roll < 0.55) return 1;
  if (roll < 0.9) return 2;
  return 3;
}

/** Pull excess outliers back to the family edge, keeping a random subset out. */
function capFamilyOutliers(
  swatches: AuditSwatch[],
  range: FamilyRange,
  maxOut: number,
  rng: () => number,
): void {
  const outside = swatches
    .map((swatch, index) => (isOutsideFamily(swatch, range) ? index : -1))
    .filter((index) => index >= 0);
  let excess = outside.length - maxOut;
  if (excess <= 0) return;

  for (let i = outside.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const a = outside[i]!;
    outside[i] = outside[j]!;
    outside[j] = a;
  }

  for (const index of outside) {
    if (excess <= 0) break;
    const swatch = swatches[index]!;
    swatch.lightness = clamp(swatch.lightness, range.lightness[0], range.lightness[1]);
    swatch.chroma = clamp(swatch.chroma, range.chroma[0], range.chroma[1]);
    swatch.value = formatOklch(swatch.lightness, swatch.chroma, swatch.hue);
    excess--;
  }
}

/**
 * Deterministic audit set: `perFamily` schemes per family, each with distinct
 * slot hues; hidden duplicate controls for self-consistency; and context
 * variants that keep a target swatch fixed while shifting one neighbor's hue.
 * Everything is shuffled so family, duplication and variant grouping are not
 * guessable from position.
 */
export function generateAuditDataset(options: AuditOptions = {}): AuditDataset {
  const seed = options.seed ?? 1;
  const perFamily = options.perFamily ?? ((options.curated ?? true) ? 25 : 10);
  const swatchCount = options.swatchesPerScheme ?? 6;
  const controls = options.controls ?? 6;
  const variantGroups = options.variantGroups ?? 4;
  const variantsPerGroup = options.variantsPerGroup ?? 2;
  const divergence = options.divergence ?? 0.35;
  const hueDriftShare = options.hueDriftShare ?? 0.1;
  const curated = options.curated ?? true;

  for (const [name, value] of Object.entries({
    perFamily,
    swatchCount,
    controls,
    variantGroups,
    variantsPerGroup,
  })) {
    if (!Number.isInteger(value) || value < 0) {
      throw new Error(`${name} must be a non-negative integer`);
    }
  }
  if (swatchCount < 1 || swatchCount > SLOT_NAMES.length) {
    throw new Error(`swatchesPerScheme must be between 1 and ${SLOT_NAMES.length}`);
  }
  if (controls > FAMILY_NAMES.length * perFamily) {
    throw new Error('controls cannot exceed the number of generated schemes');
  }
  if (!Number.isFinite(divergence) || divergence < 0) {
    throw new Error('divergence must be a finite number >= 0');
  }
  if (!Number.isFinite(hueDriftShare) || hueDriftShare < 0 || hueDriftShare > 1) {
    throw new Error('hueDriftShare must be between 0 and 1');
  }

  const rng = mulberry32(seed);
  const schemes: AuditScheme[] = [];
  let counter = 0;
  const nextId = (): string => `S${String(++counter).padStart(3, '0')}`;

  for (const family of FAMILY_NAMES) {
    if (!curated) break;
    const catalog = CURATED_SCHEMES.filter((entry) => entry.family === family);
    for (let i = 0; i < perFamily; i++) {
      const entry = catalog[i % catalog.length]!;
      const round = Math.floor(i / catalog.length);
      const id = nextId();
      // Round 0 is the hand-picked scheme itself; later rounds jitter each
      // color independently so single colors leave the family, not the set.
      const swatches = entry.colors.map((color) => {
        const jitterL = round === 0 ? 0 : (rng() * 2 - 1) * (0.01 + round * 0.008);
        const jitterC = round === 0 ? 0 : (rng() * 2 - 1) * (0.008 + round * 0.006);
        const jitterH = round === 0 ? 0 : (rng() * 2 - 1) * (1.5 + round);
        return makeSwatch(
          id,
          color.slot,
          clamp(color.lightness + jitterL, 0.05, 0.98),
          clamp(color.chroma + jitterC, 0, 0.37),
          (SLOT_HUES[color.slot] + (color.hueOffset ?? 0) + jitterH + 360) % 360,
        );
      });
      capFamilyOutliers(swatches, FAMILIES[family], round === 0 ? 3 : allowedOutliers(rng), rng);
      schemes.push({
        id,
        family,
        controlOf: null,
        variantOf: null,
        targetSlot: null,
        swatches,
      });
    }
  }

  for (const family of FAMILY_NAMES) {
    if (curated) break;
    const range = FAMILIES[family];
    for (let i = 0; i < perFamily; i++) {
      const id = nextId();
      const start = (counter * 3) % SLOT_NAMES.length;
      const slots: SlotName[] = [];
      for (let k = 0; k < swatchCount; k++) {
        slots.push(SLOT_NAMES[(start + k) % SLOT_NAMES.length]!);
      }

      const [lMin, lMax] = range.lightness;
      const [cMin, cMax] = range.chroma;
      const centerL = (lMin + lMax) / 2;
      const centerC = (cMin + cMax) / 2;
      const halfL = (lMax - lMin) / 2;
      const halfC = (cMax - cMin) / 2;

      // The palette's base stays inside the family; divergence is applied per
      // color, so single swatches leave the family rather than the whole set.
      const spread = divergence * (0.5 + rng());
      const baseLightness = clamp(centerL + (rng() * 2 - 1) * halfL, 0.05, 0.98);
      const baseChroma = clamp(centerC + (rng() * 2 - 1) * halfC, 0, 0.37);

      // Occasionally shift the whole hue set: the "entirely different color"
      // failure mode, kept harmonious internally so it is judged by naming.
      const drift =
        rng() < hueDriftShare ? (rng() < 0.5 ? -1 : 1) * (15 + rng() * 30) : 0;

      const swatches = slots.map((slot): AuditSwatch => {
        const lightness = clamp(
          baseLightness + (rng() * 2 - 1) * halfL * spread,
          0.05,
          0.98,
        );
        const chroma = clamp(
          baseChroma + (rng() * 2 - 1) * halfC * spread,
          0,
          0.37,
        );
        const hue = (SLOT_HUES[slot] + drift + 360) % 360;
        return makeSwatch(id, slot, lightness, chroma, hue);
      });
      capFamilyOutliers(swatches, range, allowedOutliers(rng), rng);

      schemes.push({
        id,
        family,
        controlOf: null,
        variantOf: null,
        targetSlot: null,
        swatches,
      });
    }
  }

  const baseSchemes = schemes.slice();
  const baseCount = baseSchemes.length;
  if (baseCount === 0 && (controls > 0 || variantGroups > 0)) {
    throw new Error('no base schemes to derive controls or variants from');
  }

  for (let i = 0; i < controls; i++) {
    const source = baseSchemes[Math.floor((i * 7 + 3) % baseCount)]!;
    const id = nextId();
    schemes.push({
      id,
      family: source.family,
      controlOf: source.id,
      variantOf: null,
      targetSlot: null,
      swatches: source.swatches.map((swatch) =>
        makeSwatch(id, swatch.slot, swatch.lightness, swatch.chroma, swatch.hue),
      ),
    });
  }

  for (let group = 0; group < variantGroups; group++) {
    const source = baseSchemes[Math.floor((group * 5 + 1) % baseCount)]!;
    const target = source.swatches[Math.floor(rng() * source.swatches.length)]!;
    const others = source.swatches.filter((swatch) => swatch.slot !== target.slot);

    for (let k = 1; k <= variantsPerGroup; k++) {
      const id = nextId();
      const neighbor = others[(group + k) % others.length]!;
      const shift = (k % 2 === 1 ? 1 : -1) * (6 + 4 * k);
      const swatches = source.swatches.map((swatch) => {
        if (swatch.slot === target.slot) {
          return makeSwatch(id, swatch.slot, swatch.lightness, swatch.chroma, swatch.hue);
        }
        if (swatch.slot === neighbor.slot) {
          const hue = (swatch.hue + shift + 360) % 360;
          return makeSwatch(id, swatch.slot, swatch.lightness, swatch.chroma, hue);
        }
        return makeSwatch(id, swatch.slot, swatch.lightness, swatch.chroma, swatch.hue);
      });
      schemes.push({
        id,
        family: source.family,
        controlOf: null,
        variantOf: source.id,
        targetSlot: target.slot,
        swatches,
      });
    }
  }

  for (let i = schemes.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const a = schemes[i]!;
    schemes[i] = schemes[j]!;
    schemes[j] = a;
  }

  return { version: 2, colorSpace: 'oklch', seed, schemes };
}
