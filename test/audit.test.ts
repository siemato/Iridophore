import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  FAMILIES,
  FAMILY_NAMES,
  SLOT_HUES,
  SLOT_NAMES,
  formatOklch,
  generateAuditDataset,
} from '../src/audit/schemes.ts';
import { CURATED_SCHEMES } from '../src/audit/curated.ts';
import { renderAuditHtml } from '../src/audit/render.ts';

const small = { seed: 7, perFamily: 2, swatchesPerScheme: 5, controls: 1, variantGroups: 2, variantsPerGroup: 2, curated: false };

test('curated catalog is the default source', () => {
  const dataset = generateAuditDataset({ seed: 1, perFamily: 1, controls: 0, variantGroups: 0 });
  assert.equal(dataset.schemes.length, FAMILY_NAMES.length);
  for (const scheme of dataset.schemes) {
    const entry = CURATED_SCHEMES.find((candidate) => candidate.family === scheme.family)!;
    assert.equal(scheme.swatches.length, entry.colors.length);
    const first = entry.colors[0]!;
    const swatch = scheme.swatches[0]!;
    assert.equal(swatch.slot, first.slot);
    assert.equal(
      swatch.value,
      formatOklch(
        first.lightness,
        first.chroma,
        (SLOT_HUES[first.slot] + (first.hueOffset ?? 0) + 360) % 360,
      ),
    );
  }
});

test('generateAuditDataset is deterministic for a seed and varies across seeds', () => {
  const a = generateAuditDataset(small);
  const b = generateAuditDataset(small);
  const c = generateAuditDataset({ ...small, seed: 8 });
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
});

test('generateAuditDataset produces base, control and variant schemes', () => {
  const dataset = generateAuditDataset(small);
  assert.equal(dataset.schemes.length, FAMILY_NAMES.length * 2 + 1 + 2 * 2);
  assert.equal(dataset.schemes.filter((scheme) => scheme.controlOf !== null).length, 1);
  assert.equal(dataset.schemes.filter((scheme) => scheme.variantOf !== null).length, 4);
  for (const scheme of dataset.schemes) {
    assert.equal(scheme.swatches.length, 5);
    assert.equal(new Set(scheme.swatches.map((swatch) => swatch.slot)).size, 5);
  }
});

test('variants keep the target swatch and shift a neighbor hue', () => {
  const dataset = generateAuditDataset({ ...small, controls: 0 });
  const byId = new Map(dataset.schemes.map((scheme) => [scheme.id, scheme]));
  const variants = dataset.schemes.filter((scheme) => scheme.variantOf !== null);
  assert.ok(variants.length > 0);
  for (const variant of variants) {
    const source = byId.get(variant.variantOf!);
    assert.ok(source, variant.variantOf ?? '');
    const target = variant.targetSlot!;
    const variantTarget = variant.swatches.find((swatch) => swatch.slot === target)!;
    const sourceTarget = source.swatches.find((swatch) => swatch.slot === target)!;
    assert.equal(variantTarget.value, sourceTarget.value);
    const changed = variant.swatches.filter((swatch) => {
      const original = source.swatches.find((candidate) => candidate.slot === swatch.slot)!;
      return swatch.hue !== original.hue;
    });
    assert.equal(changed.length, 1);
    assert.notEqual(changed[0]!.slot, target);
  }
});

test('every swatch is an OKLCH token with no hex encoding, and numbers agree', () => {
  const dataset = generateAuditDataset({ ...small, controls: 0 });
  for (const scheme of dataset.schemes) {
    for (const swatch of scheme.swatches) {
      assert.match(swatch.value, /^oklch\(\d+(\.\d+)?% \d+\.\d{4} \d+\.\d{2}\)$/);
      assert.doesNotMatch(swatch.value, /#/);
      assert.equal(formatOklch(swatch.lightness, swatch.chroma, swatch.hue), swatch.value);
    }
  }
});

test('family shaping keeps lightness and chroma inside the family range at zero divergence', () => {
  const dataset = generateAuditDataset({ seed: 5, perFamily: 4, swatchesPerScheme: 8, controls: 0, variantGroups: 0, divergence: 0, hueDriftShare: 0, curated: false });
  for (const scheme of dataset.schemes) {
    const range = FAMILIES[scheme.family];
    for (const swatch of scheme.swatches) {
      assert.ok(swatch.lightness >= range.lightness[0] && swatch.lightness <= range.lightness[1]);
      assert.ok(swatch.chroma >= range.chroma[0] && swatch.chroma <= range.chroma[1]);
    }
  }
});

test('divergence pushes some swatches outside the family range', () => {
  const dataset = generateAuditDataset({ seed: 5, perFamily: 10, swatchesPerScheme: 8, controls: 0, variantGroups: 0, divergence: 1.5, hueDriftShare: 0, curated: false });
  let outside = 0;
  for (const scheme of dataset.schemes) {
    const range = FAMILIES[scheme.family];
    for (const swatch of scheme.swatches) {
      if (
        swatch.lightness < range.lightness[0] ||
        swatch.lightness > range.lightness[1] ||
        swatch.chroma < range.chroma[0] ||
        swatch.chroma > range.chroma[1]
      ) {
        outside++;
      }
    }
  }
  assert.ok(outside > 0, 'expected at least one out-of-family swatch');
});

test('divergence moves individual colors, not whole palettes, out of family', () => {
  const dataset = generateAuditDataset({ seed: 4, perFamily: 10, swatchesPerScheme: 8, controls: 0, variantGroups: 0, divergence: 0.5, hueDriftShare: 0, curated: false });
  let mixed = 0;
  let fullyOutside = 0;
  for (const scheme of dataset.schemes) {
    const range = FAMILIES[scheme.family];
    const outside = scheme.swatches.filter(
      (swatch) =>
        swatch.lightness < range.lightness[0] ||
        swatch.lightness > range.lightness[1] ||
        swatch.chroma < range.chroma[0] ||
        swatch.chroma > range.chroma[1],
    ).length;
    if (outside > 0 && outside < scheme.swatches.length) mixed++;
    if (outside === scheme.swatches.length) fullyOutside++;
  }
  assert.ok(mixed > 0, 'expected palettes with only some colors outside the family');
  assert.equal(fullyOutside, 0, 'no palette should leave the family as a whole');
});

test('no palette has more than three colors outside its family', () => {
  const datasets = [
    generateAuditDataset({ seed: 11, perFamily: 10, swatchesPerScheme: 8, controls: 0, variantGroups: 0, divergence: 3, hueDriftShare: 0, curated: false }),
    generateAuditDataset({ seed: 12, perFamily: 25, controls: 0, variantGroups: 0 }),
  ];
  for (const dataset of datasets) {
    for (const scheme of dataset.schemes) {
      const range = FAMILIES[scheme.family];
      const outside = scheme.swatches.filter(
        (swatch) =>
          swatch.lightness < range.lightness[0] ||
          swatch.lightness > range.lightness[1] ||
          swatch.chroma < range.chroma[0] ||
          swatch.chroma > range.chroma[1],
      ).length;
      assert.ok(outside <= 3, `${scheme.id}: ${outside} colors outside ${scheme.family}`);
    }
  }
});

test('hue drift moves a whole scheme away from its slot anchors', () => {
  const dataset = generateAuditDataset({ seed: 9, perFamily: 1, swatchesPerScheme: 4, controls: 0, variantGroups: 0, divergence: 0, hueDriftShare: 1, curated: false });
  for (const scheme of dataset.schemes) {
    for (const swatch of scheme.swatches) {
      assert.notEqual(swatch.hue, SLOT_HUES[swatch.slot]);
    }
  }
});

test('formatOklch is stable and slot names cover the eight hues', () => {
  assert.equal(formatOklch(0.5, 0.1, 30), 'oklch(50.00% 0.1000 30.00)');
  assert.deepEqual(SLOT_NAMES, [
    'red',
    'orange',
    'yellow',
    'green',
    'cyan',
    'blue',
    'violet',
    'magenta',
  ]);
});

test('renderAuditHtml embeds schemes, judgments and the export handler', () => {
  const dataset = generateAuditDataset({ seed: 2, perFamily: 1, swatchesPerScheme: 4, controls: 0, variantGroups: 0 });
  const html = renderAuditHtml(dataset);
  for (const scheme of dataset.schemes) {
    assert.match(html, new RegExp(scheme.id));
  }
  assert.match(html, /window\.__AUDIT_DATA__/);
  assert.match(html, /iridophore-audit-/);
  assert.match(html, /data-kind="familyFit"/);
  assert.match(html, /data-kind="harmony"/);
  assert.match(html, /<option value="">/);
  assert.match(html, /id="copy"/);
  assert.match(html, /id="output"/);
  assert.match(html, /oklch\(/);
});
