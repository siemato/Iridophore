import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, extname, join, relative, sep } from 'node:path';

/** File types the collector treats as research documents. */
export const RESEARCH_EXTENSIONS = new Set([
  '.md',
  '.txt',
  '.json',
  '.csv',
  '.tsv',
  '.xml',
  '.html',
]);

export interface ResearchDocument {
  /** POSIX-style path relative to the research root. */
  readonly path: string;
  readonly bytes: number;
  readonly sha256: string;
}

export interface Manifest {
  readonly version: 1;
  readonly collectedAt: string;
  readonly documents: readonly ResearchDocument[];
}

function comparePaths(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Recursively list files, skipping dot-files/directories and ordering deterministically. */
async function walk(current: string): Promise<string[]> {
  const entries = await readdir(current, { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  const files: string[] = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const full = join(current, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

/** Hash and describe every supported document under `researchRoot`. */
export async function collectDocuments(
  researchRoot: string,
  options: { extensions?: ReadonlySet<string> } = {},
): Promise<ResearchDocument[]> {
  const extensions = options.extensions ?? RESEARCH_EXTENSIONS;
  const documents: ResearchDocument[] = [];
  for (const file of await walk(researchRoot)) {
    if (!extensions.has(extname(file).toLowerCase())) continue;
    const bytes = await readFile(file);
    documents.push({
      path: relative(researchRoot, file).split(sep).join('/'),
      bytes: bytes.byteLength,
      sha256: createHash('sha256').update(bytes).digest('hex'),
    });
  }
  return documents.sort((a, b) => comparePaths(a.path, b.path));
}

export async function writeManifest(manifest: Manifest, path: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
}

export async function readManifest(path: string): Promise<Manifest> {
  return JSON.parse(await readFile(path, 'utf8')) as Manifest;
}
