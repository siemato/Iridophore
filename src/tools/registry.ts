import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export interface ToolContext {
  readonly cwd: string;
  readonly out: (text: string) => void;
}

export interface Tool {
  readonly name: string;
  readonly description: string;
  run(args: string[], context: ToolContext): void | Promise<void>;
}

/** Registry populated by `defineTool` when tool modules are imported. */
export const registry = new Map<string, Tool>();

export function defineTool(tool: Tool): Tool {
  if (registry.has(tool.name)) {
    throw new Error(`tool "${tool.name}" is already defined`);
  }
  registry.set(tool.name, tool);
  return tool;
}

/** Import every `*.tool.ts` module in a directory and return the registry. */
export async function loadTools(directory: string): Promise<Tool[]> {
  let entries: string[];
  try {
    entries = await readdir(directory);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
  for (const entry of entries.sort()) {
    if (!entry.endsWith('.tool.ts')) continue;
    await import(pathToFileURL(join(directory, entry)).href);
  }
  return [...registry.values()].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}
