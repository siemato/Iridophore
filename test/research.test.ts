import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test, type TestContext } from 'node:test';

import { collectDocuments, readManifest, writeManifest } from '../src/research/collect.ts';
import { chunkText, normalizeText, processManifest } from '../src/research/process.ts';

async function tempDir(t: TestContext): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), 'iridophore-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test('collectDocuments finds supported files deterministically', async (t) => {
  const research = join(await tempDir(t), 'research');
  await mkdir(join(research, 'nested'), { recursive: true });
  await writeFile(join(research, 'b.md'), '# B\n');
  await writeFile(join(research, 'nested', 'a.txt'), 'A\n');
  await writeFile(join(research, 'skip.bin'), 'nope');
  await writeFile(join(research, '.hidden.md'), 'hidden');

  const documents = await collectDocuments(research);
  assert.deepEqual(
    documents.map((document) => document.path),
    ['b.md', 'nested/a.txt'],
  );
  assert.equal(documents[0]?.bytes, 4);
  assert.match(documents[0]?.sha256 ?? '', /^[0-9a-f]{64}$/);
});

test('manifest round-trips through JSON', async (t) => {
  const root = await tempDir(t);
  const manifest = {
    version: 1 as const,
    collectedAt: '2025-01-01T00:00:00.000Z',
    documents: [{ path: 'a.md', bytes: 1, sha256: 'x' }],
  };
  const path = join(root, 'data', 'manifest.json');
  await writeManifest(manifest, path);
  assert.deepEqual(await readManifest(path), manifest);
});

test('normalizeText cleans line endings and whitespace', () => {
  assert.equal(normalizeText(' a  \r\n\r\n\r\nb\r\n'), 'a\n\nb');
});

test('chunkText packs paragraphs and splits long ones', () => {
  assert.deepEqual(chunkText('aaaa\n\nbbbb\n\ncccc', 10), ['aaaa\n\nbbbb', 'cccc']);
  assert.deepEqual(chunkText('x'.repeat(25), 10), [
    'x'.repeat(10),
    'x'.repeat(10),
    'x'.repeat(5),
  ]);
  assert.throws(() => chunkText('x', 0), RangeError);
});

test('processManifest writes chunks and an index', async (t) => {
  const root = await tempDir(t);
  const research = join(root, 'research');
  const processed = join(root, 'data', 'processed');
  await mkdir(research, { recursive: true });
  await writeFile(join(research, 'note.md'), '# Note\r\n\r\nfirst paragraph\r\n\r\nsecond paragraph\r\n');

  const documents = await collectDocuments(research);
  const manifest = {
    version: 1 as const,
    collectedAt: '2025-01-01T00:00:00.000Z',
    documents,
  };
  const result = await processManifest(manifest, research, processed, { maxChars: 20 });

  assert.equal(result.length, 1);
  assert.deepEqual(
    result[0]?.chunks.map((chunk) => chunk.text),
    ['# Note', 'first paragraph', 'second paragraph'],
  );

  const index = JSON.parse(await readFile(join(processed, 'index.json'), 'utf8'));
  assert.deepEqual(index, [{ path: 'note.md', sha256: documents[0]?.sha256, chunks: 3 }]);
});
