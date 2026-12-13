import assert from 'node:assert/strict';
import { test } from 'node:test';

import { defineTool, registry } from '../src/tools/registry.ts';

test('defineTool registers a tool and rejects duplicates', () => {
  const tool = defineTool({ name: 'test-tool', description: 'test', run: () => {} });
  assert.equal(registry.get('test-tool'), tool);
  assert.throws(
    () => defineTool({ name: 'test-tool', description: 'again', run: () => {} }),
    /already defined/,
  );
});
