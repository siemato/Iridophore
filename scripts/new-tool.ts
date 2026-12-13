#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { projectRoot } from '../src/config.ts';

const name = process.argv[2];
if (name === undefined || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) {
  console.error('usage: npm run new-tool -- <kebab-case-name>');
  process.exit(1);
}

const file = join(projectRoot, 'src', 'tools', `${name}.tool.ts`);
if (existsSync(file)) {
  console.error(`already exists: ${file}`);
  process.exit(1);
}

const source = `import { defineTool } from './registry.ts';

defineTool({
  name: '${name}',
  description: 'TODO: describe what ${name} does.',
  run(args, context) {
    context.out(\`${name}: \${args.join(' ')}\`);
  },
});
`;

await writeFile(file, source, 'utf8');
console.log(`created ${file}`);
console.log(`run it with: npm run tools -- run ${name} -- <args>`);
