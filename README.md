# Iridophore

Scaffolding for a small research pipeline:

1. **collect** research documents from `research/`,
2. **process** them into normalized, chunked JSON,
3. **script** new tools from `src/tools/` and run them from the CLI.

TypeScript runs directly on Node (type stripping), so there is no build step.

## Getting started

```sh
npm install

# put documents in research/ (.md, .txt, .json, .csv, ...)
npm run collect        # writes data/manifest.json
npm run process        # writes data/processed/

npm run new-tool -- word-count   # scaffolds src/tools/word-count.tool.ts
npm run tools -- list
npm run tools -- run word-count -- hello world

npm run visualize -- examples/ansi-slots.json   # writes data/visualizations/ansi-slots.html
npm run audit                                   # writes data/visualizations/color-audit.html

npm test
npm run typecheck
```

## Layout

```
research/            source documents (tracked)
data/                generated manifest and processed chunks (ignored)
src/
  cli.ts             command line entry point
  config.ts          paths derived from the project root
  math/              exact and high precision numeric helpers
  research/          collection and processing pipeline
  tools/             scripted tools and their registry
  viz/               palette JSON validation and HTML rendering
  audit/             deterministic audit-set generation and interactive HTML
scripts/new-tool.ts  tool scaffolder
scripts/visualize.ts palette JSON -> HTML visualization
scripts/audit.ts     color audit set -> interactive HTML
test/                node:test suites
```

## Numeric policy

Binary floating point is only used at the edges (I/O, display). Anything that
accumulates or compares values goes through one of:

- `Rational` - exact arithmetic over `BigInt`. Every `number` converts to the
  exact rational value of its binary64 representation with
  `Rational.fromNumber`, and decimal strings parse exactly with `Rational.parse`.
- `Decimal` - [decimal.js](https://mikemcl.github.io/decimal.js/) configured for
  50 significant digits with half-even rounding, for operations that are not
  rational (square roots) or where a decimal result is wanted. Pass strings for
  exact decimal input; numbers use their shortest decimal representation.
- `Welford` - a numerically stable running mean/variance accumulator in
  `Decimal`, plus `exactMean`/`exactVariance` for fully exact results.

## Commands

- `npm run collect` - scan `research/` and write `data/manifest.json`
- `npm run process` - read the manifest and write chunked documents to `data/processed/`
- `npm run tools -- list` / `run <name> [args...]` - list or run tools (use `--` before negative numbers)
- `npm run new-tool -- <name>` - scaffold a new tool
- `npm run visualize -- <palette.json> [output.html]` - render a JSON color list to a self-contained HTML page (light and dark grounds); defaults to `data/visualizations/<name>.html`
- `npm run audit -- [--seed N] [--per-family N] [--swatches N] [--controls N] [--variant-groups N] [--variants N] [--out FILE]` - generate an interactive OKLCH audit page with scheme-level family-fit/harmony ratings and context variants; click colors to mark failures and download the marks as JSON
