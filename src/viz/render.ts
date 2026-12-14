import type { Palette, PaletteColor } from './palette.ts';

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character] ?? character);
}

function renderSwatch(color: PaletteColor): string {
  const note =
    color.note === undefined ? '' : `\n          <span class="note">${escapeHtml(color.note)}</span>`;
  return `      <figure class="swatch">
        <div class="chip" style="background: ${color.value}"></div>
        <figcaption>
          <span class="name">${escapeHtml(color.name)}</span>
          <code>${escapeHtml(color.value)}</code>${note}
        </figcaption>
      </figure>`;
}

function renderTheme(theme: 'light' | 'dark', palette: Palette): string {
  const label = theme === 'light' ? 'Light mode' : 'Dark mode';
  const swatches = palette.colors.map(renderSwatch).join('\n');
  return `    <section class="theme theme-${theme}" aria-label="${label}">
      <h2>${label}</h2>
      <div class="grid">
${swatches}
      </div>
    </section>`;
}

/**
 * Render a deterministic, self-contained HTML page showing every color on
 * both a light and a dark ground. Values are delivery encodings only, so the
 * page states that explicitly rather than implying they define identity.
 */
export function renderPaletteHtml(palette: Palette): string {
  const count = palette.colors.length;
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(palette.title)}</title>
    <style>
      :root {
        color-scheme: light dark;
        font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
        --radius: 10px;
      }
      * { box-sizing: border-box; }
      body { margin: 0; padding: 2rem; }
      header { max-width: 72rem; margin: 0 auto 1.5rem; }
      h1 { margin: 0 0 0.25rem; font-size: 1.4rem; }
      header p { margin: 0; opacity: 0.7; font-size: 0.9rem; }
      h2 { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; opacity: 0.65; }
      .theme {
        max-width: 72rem;
        margin: 0 auto 1.5rem;
        padding: 1.25rem;
        border-radius: var(--radius);
      }
      .theme-light { background: #f5f5f2; color: #1a1a1a; border: 1px solid #ddddD6; }
      .theme-dark { background: #141414; color: #ededed; border: 1px solid #333333; }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
        gap: 0.9rem;
      }
      .swatch { margin: 0; background: color-mix(in srgb, currentColor 6%, transparent); border-radius: calc(var(--radius) - 2px); overflow: hidden; }
      .chip { height: 5rem; border-bottom: 1px solid color-mix(in srgb, currentColor 14%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 10%, transparent); }
      figcaption { display: flex; flex-direction: column; gap: 0.15rem; padding: 0.55rem 0.65rem 0.65rem; font-size: 0.85rem; }
      .name { font-weight: 600; }
      code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.78rem; opacity: 0.75; }
      .note { font-size: 0.78rem; opacity: 0.65; }
      footer { max-width: 72rem; margin: 0 auto; font-size: 0.78rem; opacity: 0.6; }
    </style>
  </head>
  <body>
    <header>
      <h1>${escapeHtml(palette.title)}</h1>
      <p>${count} color${count === 1 ? '' : 's'} · shown on light and dark grounds</p>
    </header>
${renderTheme('light', palette)}
${renderTheme('dark', palette)}
    <footer>
      Values are delivery encodings for inspection only. They are not identity
      definitions of the color model.
    </footer>
  </body>
</html>
`;
}
