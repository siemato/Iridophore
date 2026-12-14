export interface PaletteColor {
  name: string;
  value: string;
  note?: string;
}

export interface Palette {
  title: string;
  colors: PaletteColor[];
}

// A CSS color token: hex, a named color, or a color function such as
// rgb()/oklch(). The value is a delivery encoding for drawing, never an
// identity definition. `url()`, `var()` and `expression()` are rejected.
const COLOR_FUNCTION = /^[a-zA-Z]+\([0-9a-zA-Z.,%/ +\-]*\)$/;
const HEX_COLOR = /^#[0-9a-fA-F]{3,8}$/;
const NAMED_COLOR = /^[a-zA-Z]+$/;

function requireString(value: unknown, path: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${path} must be a non-empty string`);
  }
  return value;
}

function parseColorValue(value: unknown, path: string): string {
  const text = requireString(value, path);
  const isColor =
    HEX_COLOR.test(text) || NAMED_COLOR.test(text) || COLOR_FUNCTION.test(text);
  const isUnsafeFunction = /^(url|var|expression)\(/i.test(text);
  if (!isColor || isUnsafeFunction) {
    throw new Error(`${path} is not a supported CSS color: ${JSON.stringify(text)}`);
  }
  return text;
}

/** Validate untrusted JSON into a Palette, with a path in every error. */
export function parsePalette(input: unknown): Palette {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new Error('palette must be a JSON object');
  }
  const record = input as Record<string, unknown>;
  const title =
    record.title === undefined ? 'Palette' : requireString(record.title, 'title');

  if (!Array.isArray(record.colors) || record.colors.length === 0) {
    throw new Error('colors must be a non-empty array');
  }

  const colors = record.colors.map((entry, index): PaletteColor => {
    if (typeof entry !== 'object' || entry === null || Array.isArray(entry)) {
      throw new Error(`colors[${index}] must be an object`);
    }
    const item = entry as Record<string, unknown>;
    const name = requireString(item.name, `colors[${index}].name`);
    const value = parseColorValue(item.value, `colors[${index}].value`);
    if (item.note === undefined) {
      return { name, value };
    }
    return { name, value, note: requireString(item.note, `colors[${index}].note`) };
  });

  return { title, colors };
}
