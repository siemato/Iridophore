#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

import { generateAuditDataset, renderAuditHtml } from '../src/audit/index.ts';
import { projectRoot } from '../src/config.ts';

const usage =
  'usage: npm run audit -- [--generated] [--seed N] [--per-family N] [--swatches N] [--controls N] [--variant-groups N] [--variants N] [--divergence N] [--hue-drift N] [--out FILE]';

function readOption(name: string): string | undefined {
  const index = process.argv.indexOf(name);
  return index === -1 ? undefined : process.argv[index + 1];
}

function readInteger(name: string, fallback: number): number {
  const raw = readOption(name);
  if (raw === undefined) return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 0) {
    console.error(`${name} must be a non-negative integer`);
    process.exit(1);
  }
  return value;
}

function readNumber(name: string, fallback: number): number {
  const raw = readOption(name);
  if (raw === undefined) return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) {
    console.error(`${name} must be a non-negative number`);
    process.exit(1);
  }
  return value;
}

try {
  const curated = !process.argv.includes('--generated');
  const dataset = generateAuditDataset({
    curated,
    seed: readInteger('--seed', 1),
    perFamily: readInteger('--per-family', curated ? 25 : 10),
    swatchesPerScheme: readInteger('--swatches', 6),
    controls: readInteger('--controls', 6),
    variantGroups: readInteger('--variant-groups', 4),
    variantsPerGroup: readInteger('--variants', 2),
    divergence: readNumber('--divergence', 0.35),
    hueDriftShare: readNumber('--hue-drift', 0.1),
  });

  const output = readOption('--out');
  const outputPath =
    output === undefined
      ? join(projectRoot, 'data', 'visualizations', 'color-audit.html')
      : resolve(output);

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, renderAuditHtml(dataset), 'utf8');

  const samples = dataset.schemes.reduce((sum, scheme) => sum + scheme.swatches.length, 0);
  console.log(`wrote ${outputPath} (${dataset.schemes.length} schemes, ${samples} colors)`);
  console.log(`open it in a browser, then download the marked JSON when done`);
} catch (error) {
  console.error(`audit: ${error instanceof Error ? error.message : String(error)}`);
  console.error(usage);
  process.exit(1);
}
