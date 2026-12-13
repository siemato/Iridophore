#!/usr/bin/env node
import { mkdir } from 'node:fs/promises';
import { relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';

import { paths, projectRoot } from './config.ts';
import { collectDocuments, readManifest, writeManifest } from './research/collect.ts';
import { processManifest } from './research/process.ts';
import { loadTools, registry } from './tools/registry.ts';

const USAGE = `iridophore <command> [options]

Commands:
  collect   Scan research/ and write data/manifest.json
  process   Chunk collected documents into data/processed/
  tools     List or run scripted tools
            tools list
            tools run <name> [args...]

Options:
  -r, --root <dir>  Project root to operate on (default: this checkout)
  -h, --help        Show this help
`;

function display(path: string): string {
  const value = relative(process.cwd(), path);
  return value === '' ? path : value;
}

async function dispatch(argv: string[]): Promise<number> {
  const { values, positionals } = parseArgs({
    args: argv,
    options: {
      root: { type: 'string', short: 'r' },
      help: { type: 'boolean', short: 'h' },
    },
    allowPositionals: true,
    strict: false,
  });

  const [command, ...rest] = positionals;
  if (values.help || command === undefined || command === 'help') {
    console.log(USAGE);
    return command === undefined ? 1 : 0;
  }

  const root = typeof values.root === 'string' ? resolve(values.root) : projectRoot;
  const project = paths(root);

  switch (command) {
    case 'collect': {
      await mkdir(project.research, { recursive: true });
      const documents = await collectDocuments(project.research);
      await writeManifest(
        { version: 1, collectedAt: new Date().toISOString(), documents },
        project.manifest,
      );
      console.log(`collected ${documents.length} document(s) into ${display(project.manifest)}`);
      return 0;
    }

    case 'process': {
      let manifest;
      try {
        manifest = await readManifest(project.manifest);
      } catch (error) {
        throw new Error(`no manifest at ${display(project.manifest)}; run collect first`, {
          cause: error,
        });
      }
      const processed = await processManifest(manifest, project.research, project.processed);
      const chunks = processed.reduce((total, document) => total + document.chunks.length, 0);
      console.log(`processed ${processed.length} document(s) into ${chunks} chunk(s)`);
      return 0;
    }

    case 'tools': {
      const [action, name, ...toolArgs] = rest;
      const tools = await loadTools(project.tools);
      if (action === undefined || action === 'list') {
        if (tools.length === 0) console.log('no tools defined');
        for (const tool of tools) console.log(`${tool.name.padEnd(16)} ${tool.description}`);
        return 0;
      }
      if (action === 'run') {
        if (name === undefined) throw new Error('usage: tools run <name> [args...]');
        const tool = registry.get(name);
        if (tool === undefined) {
          const available = [...registry.keys()].join(', ') || 'none';
          throw new Error(`unknown tool "${name}" (available: ${available})`);
        }
        await tool.run(toolArgs, { cwd: process.cwd(), out: (text) => console.log(text) });
        return 0;
      }
      throw new Error(`unknown tools action "${action}"`);
    }

    default:
      throw new Error(`unknown command "${command}"`);
  }
}

try {
  process.exitCode = await dispatch(process.argv.slice(2));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
