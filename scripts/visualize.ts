#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, join, resolve } from 'node:path';

import { projectRoot } from '../src/config.ts';
import { parsePalette, renderPaletteHtml } from '../src/viz/index.ts';

const usage = 'usage: npm run visualize -- <palette.json> [output.html]';

const input = process.argv[2];
if (input === undefined) {
  console.error(usage);
  process.exit(1);
}

try {
  const inputPath = resolve(input);
  const raw: unknown = JSON.parse(await readFile(inputPath, 'utf8'));
  const palette = parsePalette(raw);

  const output = process.argv[3];
  const stem = basename(inputPath, extname(inputPath));
  const outputPath =
    output === undefined
      ? join(projectRoot, 'data', 'visualizations', `${stem}.html`)
      : resolve(output);

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, renderPaletteHtml(palette), 'utf8');
  console.log(`wrote ${outputPath} (${palette.colors.length} colors)`);
} catch (error) {
  console.error(`visualize: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
