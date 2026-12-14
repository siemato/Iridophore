import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parsePalette } from '../src/viz/palette.ts';
import { escapeHtml, renderPaletteHtml } from '../src/viz/render.ts';

test('parsePalette fills defaults and keeps notes', () => {
  const palette = parsePalette({
    colors: [
      { name: 'red', value: '#ff0000', note: 'slot anchor' },
      { name: 'paper', value: 'oklch(0.97 0.01 90)' },
    ],
  });
  assert.equal(palette.title, 'Palette');
  assert.equal(palette.colors.length, 2);
  assert.equal(palette.colors[0]?.note, 'slot anchor');
  assert.equal(palette.colors[1]?.note, undefined);
});

test('parsePalette rejects malformed input with a path', () => {
  assert.throws(() => parsePalette(null), /must be a JSON object/);
  assert.throws(() => parsePalette({ colors: [] }), /colors must be a non-empty array/);
  assert.throws(
    () => parsePalette({ colors: [{ name: 'red', value: 12 }] }),
    /colors\[0\]\.value must be a non-empty string/,
  );
});

test('parsePalette rejects unsafe CSS values', () => {
  assert.throws(
    () => parsePalette({ colors: [{ name: 'x', value: 'red; background: url(https://x)' }] }),
    /not a supported CSS color/,
  );
  assert.throws(
    () => parsePalette({ colors: [{ name: 'x', value: 'url(https://example.test)' }] }),
    /not a supported CSS color/,
  );
});

test('renderPaletteHtml escapes text and renders both themes', () => {
  const html = renderPaletteHtml(
    parsePalette({
      title: '<script>alert(1)</script>',
      colors: [{ name: 'red & blue', value: '#ff0000', note: '"quoted"' }],
    }),
  );
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /red &amp; blue/);
  assert.match(html, /&quot;quoted&quot;/);
  assert.match(html, /theme-light/);
  assert.match(html, /theme-dark/);
  assert.match(html, /background: #ff0000/);
  assert.doesNotMatch(html, /<script>/);
});

test('escapeHtml covers the five special characters', () => {
  assert.equal(escapeHtml(`&<>"'`), '&amp;&lt;&gt;&quot;&#39;');
});
