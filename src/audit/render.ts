import { escapeHtml } from '../viz/render.ts';
import {
  FAMILY_FITS,
  HARMONY_VALUES,
  type AuditDataset,
  type AuditScheme,
  type AuditSwatch,
} from './schemes.ts';

function renderSwatch(swatch: AuditSwatch): string {
  return `          <button class="swatch" type="button" data-id="${escapeHtml(swatch.id)}" aria-pressed="false" title="${escapeHtml(swatch.slot)} · ${escapeHtml(swatch.value)}">
            <span class="chip" style="background: ${swatch.value}"></span>
            <span class="slot">${escapeHtml(swatch.slot)}</span>
          </button>`;
}

function renderJudgments(scheme: AuditScheme): string {
  const familyOptions =
    '<option value="">– not sure</option>' +
    FAMILY_FITS.map(
      (option) => `<option value="${option.value}">${escapeHtml(option.label)}</option>`,
    ).join('');
  const harmonyOptions =
    '<option value="">– not sure</option>' +
    HARMONY_VALUES.map(
      (option) => `<option value="${option.value}">${escapeHtml(option.label)}</option>`,
    ).join('');
  return `        <div class="judgments">
          <label>family
            <select class="judge" data-scheme="${escapeHtml(scheme.id)}" data-kind="familyFit">${familyOptions}</select>
          </label>
          <label>harmony
            <select class="judge" data-scheme="${escapeHtml(scheme.id)}" data-kind="harmony">${harmonyOptions}</select>
          </label>
        </div>`;
}

function renderScheme(scheme: AuditScheme): string {
  return `      <article class="scheme" data-scheme="${escapeHtml(scheme.id)}">
        <header>
          <span class="sid">${escapeHtml(scheme.id)}</span>
          <span class="family">${escapeHtml(scheme.family)}</span>
        </header>
        <div class="swatches">
${scheme.swatches.map(renderSwatch).join('\n')}
        </div>
${renderJudgments(scheme)}
      </article>`;
}

function serializeForScript(dataset: AuditDataset): string {
  return JSON.stringify(dataset).replace(/</g, '\\u003c');
}

/**
 * Self-contained interactive audit page. Every color is an OKLCH token (no
 * 8-bit encoding), and the downloaded JSON keeps that representation.
 */
export function renderAuditHtml(dataset: AuditDataset, title = 'Color naming audit'): string {
  const sampleCount = dataset.schemes.reduce((sum, scheme) => sum + scheme.swatches.length, 0);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <style>
      :root {
        color-scheme: light dark;
        font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
        --bg: #f2f2ef;
        --card: #ffffff;
        --ink: #1b1b1b;
        --muted: #6b6b66;
        --line: #dcdcd6;
        --fail: #e5484d;
        --radius: 8px;
      }
      @media (prefers-color-scheme: dark) {
        :root { --bg: #131313; --card: #1d1d1d; --ink: #ececec; --muted: #9a9a94; --line: #333333; }
      }
      * { box-sizing: border-box; }
      body { margin: 0; background: var(--bg); color: var(--ink); }
      .toolbar {
        position: sticky; top: 0; z-index: 2;
        display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem;
        padding: 0.75rem 1.25rem;
        background: color-mix(in srgb, var(--bg) 88%, transparent);
        backdrop-filter: blur(8px);
        border-bottom: 1px solid var(--line);
      }
      .toolbar h1 { margin: 0; font-size: 1rem; }
      .toolbar .progress { margin-left: auto; font-size: 0.85rem; color: var(--muted); font-variant-numeric: tabular-nums; }
      button.action {
        font: inherit; font-size: 0.85rem; padding: 0.35rem 0.7rem;
        border: 1px solid var(--line); border-radius: 6px;
        background: var(--card); color: var(--ink); cursor: pointer;
      }
      button.action:hover { border-color: var(--muted); }
      .hint { padding: 0.9rem 1.25rem 0; max-width: 90rem; color: var(--muted); font-size: 0.85rem; }
      .hint strong { color: var(--ink); }
      main { padding: 1rem 1.25rem 3rem; display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); max-width: 90rem; margin: 0 auto; }
      .scheme { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 0.7rem; }
      .scheme header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.55rem; }
      .sid { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.78rem; color: var(--muted); }
      .family { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
      .swatches { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
      .swatch { display: flex; flex-direction: column; gap: 0.25rem; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; text-align: left; }
      .swatch:hover .chip { outline: 2px solid color-mix(in srgb, var(--ink) 40%, transparent); outline-offset: -2px; }
      .swatch:focus-visible .chip { outline: 2px solid var(--ink); outline-offset: 2px; }
      .swatch:active .chip { transform: scale(0.98); }
      .chip { display: block; width: 100%; height: 4.2rem; border-radius: 5px; box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.12); }
      .slot { font-size: 0.72rem; color: var(--muted); }
      .swatch.failed .chip { outline: 3px solid var(--fail); outline-offset: -3px; }
      .swatch.failed .slot { color: var(--fail); font-weight: 600; }
      .swatch.failed .slot::after { content: " ✕"; }
      .judgments { display: flex; flex-wrap: wrap; gap: 0.4rem 0.6rem; margin-top: 0.55rem; padding-top: 0.5rem; border-top: 1px solid var(--line); font-size: 0.7rem; color: var(--muted); }
      .judgments label { display: flex; align-items: center; gap: 0.25rem; }
      .judgments select { font: inherit; font-size: 0.7rem; padding: 0.15rem 0.25rem; border: 1px solid var(--line); border-radius: 4px; background: var(--card); color: var(--ink); }
      .output { display: block; width: calc(100% - 2.5rem); max-width: 90rem; min-height: 9rem; margin: 0.75rem auto 0; padding: 0.6rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.72rem; line-height: 1.4; border: 1px solid var(--line); border-radius: 6px; background: var(--card); color: var(--ink); }
      .output[hidden] { display: none; }
      footer { max-width: 90rem; margin: 0 auto; padding: 0 1.25rem 2rem; color: var(--muted); font-size: 0.78rem; }
      footer code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    </style>
  </head>
  <body>
    <div class="toolbar">
      <h1>${escapeHtml(title)}</h1>
      <button class="action" id="export" type="button">Download JSON</button>
      <button class="action" id="copy" type="button">Copy JSON</button>
      <button class="action" id="reset" type="button">Reset</button>
      <span class="progress" id="progress">0 / ${sampleCount} marked failing</span>
    </div>
    <p class="hint">
      Click a color to mark it as <strong>failing</strong> (red outline); click again to clear it.
      Rate each scheme's family fit and harmony below its swatches; leave a rating
      on “– not sure” when you can't tell. Marks persist in this browser.
      Values are OKLCH, not 8-bit encodings; the browser gamut-maps them to this display, so a
      failure may be clipping rather than hue.
      ${dataset.schemes.length} schemes · ${sampleCount} colors · seed ${dataset.seed}.
    </p>
    <textarea id="output" class="output" readonly spellcheck="false" hidden aria-label="Exported JSON"></textarea>
    <main>
${dataset.schemes.map(renderScheme).join('\n')}
    </main>
    <footer>
      Exported data keeps each sample's scheme, family, slot and OKLCH value, plus the
      scheme-level family-fit and harmony ratings (null = not sure). Hidden duplicate
      schemes (controls) and context variants are included for self-consistency and
      moving-boundary analysis.
    </footer>
    <script>window.__AUDIT_DATA__ = ${serializeForScript(dataset)};</script>
    <script>
      (function () {
        var DATA = window.__AUDIT_DATA__;
        var KEY = 'iridophore-audit-v2-' + DATA.seed + '-' + DATA.schemes.length;
        var buttons = Array.prototype.slice.call(document.querySelectorAll('.swatch'));
        var selects = Array.prototype.slice.call(document.querySelectorAll('.judge'));
        var progress = document.getElementById('progress');

        function load() {
          try {
            var raw = JSON.parse(localStorage.getItem(KEY) || '{}');
            return { marks: raw.marks || {}, judgments: raw.judgments || {} };
          } catch (error) {
            return { marks: {}, judgments: {} };
          }
        }
        var state = load();

        function save() {
          try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (error) { /* private mode */ }
        }

        function refresh() {
          var failed = 0;
          buttons.forEach(function (button) {
            var on = state.marks[button.dataset.id] === true;
            button.classList.toggle('failed', on);
            button.setAttribute('aria-pressed', on ? 'true' : 'false');
            if (on) failed++;
          });
          progress.textContent = failed + ' / ' + buttons.length + ' marked failing';
        }

        buttons.forEach(function (button) {
          button.addEventListener('click', function () {
            var id = button.dataset.id;
            if (state.marks[id] === true) { delete state.marks[id]; } else { state.marks[id] = true; }
            save();
            refresh();
          });
        });

        selects.forEach(function (select) {
          var scheme = select.dataset.scheme;
          var kind = select.dataset.kind;
          var saved = state.judgments[scheme];
          if (saved && saved[kind]) select.value = saved[kind];
          select.addEventListener('change', function () {
            var entry = state.judgments[scheme] || {};
            entry[kind] = select.value;
            state.judgments[scheme] = entry;
            save();
          });
        });

        function buildPayload() {
          var samples = [];
          DATA.schemes.forEach(function (scheme) {
            scheme.swatches.forEach(function (swatch) {
              samples.push({
                schemeId: scheme.id,
                family: scheme.family,
                controlOf: scheme.controlOf,
                variantOf: scheme.variantOf,
                targetSlot: scheme.targetSlot,
                swatchId: swatch.id,
                slot: swatch.slot,
                value: swatch.value,
                lightness: swatch.lightness,
                chroma: swatch.chroma,
                hue: swatch.hue,
                failed: state.marks[swatch.id] === true
              });
            });
          });
          var judgments = {};
          DATA.schemes.forEach(function (scheme) {
            var entry = state.judgments[scheme.id] || {};
            judgments[scheme.id] = {
              familyFit: entry.familyFit || null,
              harmony: entry.harmony || null
            };
          });
          return {
            version: 2,
            exportedAt: new Date().toISOString(),
            colorSpace: 'oklch',
            seed: DATA.seed,
            samples: samples,
            judgments: judgments
          };
        }

        function showOutput() {
          var text = JSON.stringify(buildPayload(), null, 2);
          var area = document.getElementById('output');
          area.hidden = false;
          area.value = text;
          return text;
        }

        document.getElementById('export').addEventListener('click', function () {
          var text = showOutput();
          var blob = new Blob([text], { type: 'application/json' });
          var url = URL.createObjectURL(blob);
          var anchor = document.createElement('a');
          anchor.href = url;
          anchor.download = 'iridophore-audit-' + DATA.seed + '.json';
          anchor.click();
          setTimeout(function () { URL.revokeObjectURL(url); }, 0);
        });

        document.getElementById('copy').addEventListener('click', function () {
          var text = showOutput();
          var area = document.getElementById('output');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(function () { area.select(); });
          } else {
            area.select();
          }
        });

        document.getElementById('reset').addEventListener('click', function () {
          if (!window.confirm('Clear all marks and ratings?')) return;
          state = { marks: {}, judgments: {} };
          save();
          selects.forEach(function (select) { select.selectedIndex = 0; });
          document.getElementById('output').hidden = true;
          refresh();
        });

        refresh();
      })();
    </script>
  </body>
</html>
`;
}
