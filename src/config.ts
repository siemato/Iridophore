import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Absolute path to the checkout that contains this source tree. */
export const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));

export interface ProjectPaths {
  readonly root: string;
  readonly research: string;
  readonly data: string;
  readonly processed: string;
  readonly manifest: string;
  readonly tools: string;
}

/** Derive every path the pipeline uses from a single project root. */
export function paths(root: string = projectRoot): ProjectPaths {
  const data = resolve(root, 'data');
  return {
    root,
    research: resolve(root, 'research'),
    data,
    processed: resolve(data, 'processed'),
    manifest: resolve(data, 'manifest.json'),
    tools: resolve(root, 'src', 'tools'),
  };
}
