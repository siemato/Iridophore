import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { Manifest } from './collect.ts';

export interface Chunk {
  readonly index: number;
  readonly text: string;
}

export interface ProcessedDocument {
  readonly path: string;
  readonly sha256: string;
  readonly chunks: readonly Chunk[];
}

export interface ProcessedIndexEntry {
  readonly path: string;
  readonly sha256: string;
  readonly chunks: number;
}

/** Normalize line endings, strip trailing whitespace, collapse blank runs. */
export function normalizeText(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Split an oversized block on whitespace, hard-splitting only when unavoidable. */
function splitLong(text: string, maxChars: number): string[] {
  const pieces: string[] = [];
  let rest = text;
  while (rest.length > maxChars) {
    let cut = rest.lastIndexOf(' ', maxChars);
    if (cut <= 0) cut = maxChars;
    pieces.push(rest.slice(0, cut).trimEnd());
    rest = rest.slice(cut).trimStart();
  }
  if (rest.length > 0) pieces.push(rest);
  return pieces;
}

/**
 * Pack paragraphs into chunks of at most `maxChars` characters.
 * Paragraph boundaries are preferred; long paragraphs are split.
 */
export function chunkText(text: string, maxChars = 1200): string[] {
  if (!Number.isInteger(maxChars) || maxChars < 1) {
    throw new RangeError(`maxChars must be a positive integer, received ${maxChars}`);
  }
  const paragraphs = text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

  const chunks: string[] = [];
  let current = '';
  for (const paragraph of paragraphs) {
    for (const piece of splitLong(paragraph, maxChars)) {
      if (current.length === 0) current = piece;
      else if (current.length + 2 + piece.length <= maxChars) current += `\n\n${piece}`;
      else {
        chunks.push(current);
        current = piece;
      }
    }
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

/** Read every manifest entry, normalize and chunk it, and write per-document JSON. */
export async function processManifest(
  manifest: Manifest,
  researchRoot: string,
  processedDir: string,
  options: { maxChars?: number } = {},
): Promise<ProcessedDocument[]> {
  await mkdir(processedDir, { recursive: true });
  const processed: ProcessedDocument[] = [];

  for (const document of manifest.documents) {
    const raw = await readFile(join(researchRoot, document.path), 'utf8');
    const chunks = chunkText(normalizeText(raw), options.maxChars).map((text, index) => ({
      index,
      text,
    }));
    const result: ProcessedDocument = { path: document.path, sha256: document.sha256, chunks };
    await writeFile(
      join(processedDir, `${document.sha256}.json`),
      `${JSON.stringify(result, null, 2)}\n`,
      'utf8',
    );
    processed.push(result);
  }

  const index: ProcessedIndexEntry[] = processed.map((document) => ({
    path: document.path,
    sha256: document.sha256,
    chunks: document.chunks.length,
  }));
  await writeFile(join(processedDir, 'index.json'), `${JSON.stringify(index, null, 2)}\n`, 'utf8');
  return processed;
}
