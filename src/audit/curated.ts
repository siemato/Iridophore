import type { FamilyName, SlotName } from './schemes.ts';

export interface CuratedColor {
  slot: SlotName;
  lightness: number;
  chroma: number;
  /** Optional deliberate hue offset from the slot anchor, in degrees. */
  hueOffset?: number;
}

export interface CuratedScheme {
  name: string;
  family: FamilyName;
  colors: readonly CuratedColor[];
}

/**
 * Hand-picked audit schemes. They are deliberately placed at and beyond the
 * edges of each family (a pastel that is too colorful, a muted set that is
 * nearly gray, a neon that will clip) rather than at the center, so clicks
 * locate the boundary instead of confirming the middle.
 *
 * Values are OKLCH; hue comes from the slot anchor unless hueOffset says
 * otherwise. These are delivery encodings for the audit, not identities.
 */
export const CURATED_SCHEMES: readonly CuratedScheme[] = [
  // Vibrant
  {
    name: 'vibrant spectrum',
    family: 'vibrant',
    colors: [
      { slot: 'red', lightness: 0.62, chroma: 0.21 },
      { slot: 'orange', lightness: 0.7, chroma: 0.19 },
      { slot: 'yellow', lightness: 0.82, chroma: 0.18 },
      { slot: 'green', lightness: 0.68, chroma: 0.2 },
      { slot: 'cyan', lightness: 0.75, chroma: 0.14 },
      { slot: 'blue', lightness: 0.55, chroma: 0.19 },
    ],
  },
  {
    name: 'vibrant jewel',
    family: 'vibrant',
    colors: [
      { slot: 'magenta', lightness: 0.6, chroma: 0.23 },
      { slot: 'violet', lightness: 0.55, chroma: 0.22 },
      { slot: 'blue', lightness: 0.5, chroma: 0.2 },
      { slot: 'cyan', lightness: 0.7, chroma: 0.15 },
      { slot: 'green', lightness: 0.65, chroma: 0.2 },
      { slot: 'yellow', lightness: 0.8, chroma: 0.18 },
    ],
  },
  {
    name: 'vibrant tropical',
    family: 'vibrant',
    colors: [
      { slot: 'orange', lightness: 0.72, chroma: 0.2 },
      { slot: 'yellow', lightness: 0.84, chroma: 0.17 },
      { slot: 'green', lightness: 0.7, chroma: 0.19 },
      { slot: 'cyan', lightness: 0.78, chroma: 0.13 },
      { slot: 'blue', lightness: 0.56, chroma: 0.18 },
      { slot: 'magenta', lightness: 0.62, chroma: 0.22 },
    ],
  },
  {
    name: 'vibrant primary',
    family: 'vibrant',
    colors: [
      { slot: 'red', lightness: 0.6, chroma: 0.22 },
      { slot: 'yellow', lightness: 0.83, chroma: 0.18 },
      { slot: 'green', lightness: 0.66, chroma: 0.21 },
      { slot: 'cyan', lightness: 0.74, chroma: 0.14 },
      { slot: 'blue', lightness: 0.52, chroma: 0.21 },
      { slot: 'magenta', lightness: 0.61, chroma: 0.23 },
    ],
  },

  // Muted
  {
    name: 'muted nordic',
    family: 'muted',
    colors: [
      { slot: 'blue', lightness: 0.55, chroma: 0.06 },
      { slot: 'cyan', lightness: 0.68, chroma: 0.05 },
      { slot: 'green', lightness: 0.58, chroma: 0.06 },
      { slot: 'yellow', lightness: 0.72, chroma: 0.07 },
      { slot: 'orange', lightness: 0.62, chroma: 0.07 },
      { slot: 'red', lightness: 0.52, chroma: 0.08 },
    ],
  },
  {
    name: 'muted clay',
    family: 'muted',
    colors: [
      { slot: 'red', lightness: 0.55, chroma: 0.09 },
      { slot: 'orange', lightness: 0.63, chroma: 0.08 },
      { slot: 'yellow', lightness: 0.7, chroma: 0.06 },
      { slot: 'green', lightness: 0.55, chroma: 0.05 },
      { slot: 'blue', lightness: 0.5, chroma: 0.06 },
      { slot: 'violet', lightness: 0.58, chroma: 0.07 },
    ],
  },
  {
    name: 'muted sage',
    family: 'muted',
    colors: [
      { slot: 'green', lightness: 0.6, chroma: 0.05 },
      { slot: 'cyan', lightness: 0.67, chroma: 0.04 },
      { slot: 'blue', lightness: 0.53, chroma: 0.05 },
      { slot: 'violet', lightness: 0.56, chroma: 0.06 },
      { slot: 'magenta', lightness: 0.6, chroma: 0.07 },
      { slot: 'red', lightness: 0.54, chroma: 0.07 },
    ],
  },
  {
    name: 'muted dusk',
    family: 'muted',
    colors: [
      { slot: 'violet', lightness: 0.52, chroma: 0.07 },
      { slot: 'magenta', lightness: 0.57, chroma: 0.08 },
      { slot: 'red', lightness: 0.5, chroma: 0.08 },
      { slot: 'orange', lightness: 0.6, chroma: 0.07 },
      { slot: 'yellow', lightness: 0.68, chroma: 0.06 },
      { slot: 'cyan', lightness: 0.64, chroma: 0.04 },
    ],
  },

  // Natural
  {
    name: 'natural earth',
    family: 'natural',
    colors: [
      { slot: 'red', lightness: 0.48, chroma: 0.1 },
      { slot: 'orange', lightness: 0.56, chroma: 0.09 },
      { slot: 'yellow', lightness: 0.62, chroma: 0.08 },
      { slot: 'green', lightness: 0.5, chroma: 0.07 },
      { slot: 'blue', lightness: 0.42, chroma: 0.06 },
      { slot: 'magenta', lightness: 0.5, chroma: 0.08 },
    ],
  },
  {
    name: 'natural forest',
    family: 'natural',
    colors: [
      { slot: 'green', lightness: 0.46, chroma: 0.08 },
      { slot: 'cyan', lightness: 0.52, chroma: 0.05 },
      { slot: 'blue', lightness: 0.4, chroma: 0.06 },
      { slot: 'violet', lightness: 0.45, chroma: 0.07 },
      { slot: 'magenta', lightness: 0.48, chroma: 0.08 },
      { slot: 'yellow', lightness: 0.6, chroma: 0.09 },
    ],
  },
  {
    name: 'natural autumn',
    family: 'natural',
    colors: [
      { slot: 'orange', lightness: 0.58, chroma: 0.11 },
      { slot: 'yellow', lightness: 0.64, chroma: 0.09 },
      { slot: 'red', lightness: 0.5, chroma: 0.11 },
      { slot: 'magenta', lightness: 0.52, chroma: 0.09 },
      { slot: 'violet', lightness: 0.46, chroma: 0.07 },
      { slot: 'green', lightness: 0.48, chroma: 0.06 },
    ],
  },
  {
    name: 'natural stone',
    family: 'natural',
    colors: [
      { slot: 'cyan', lightness: 0.55, chroma: 0.04 },
      { slot: 'blue', lightness: 0.44, chroma: 0.05 },
      { slot: 'violet', lightness: 0.48, chroma: 0.05 },
      { slot: 'red', lightness: 0.5, chroma: 0.07 },
      { slot: 'orange', lightness: 0.57, chroma: 0.07 },
      { slot: 'yellow', lightness: 0.63, chroma: 0.07 },
    ],
  },

  // Neon
  {
    name: 'neon arcade',
    family: 'neon',
    colors: [
      { slot: 'magenta', lightness: 0.78, chroma: 0.3 },
      { slot: 'cyan', lightness: 0.85, chroma: 0.18 },
      { slot: 'yellow', lightness: 0.92, chroma: 0.22 },
      { slot: 'green', lightness: 0.82, chroma: 0.28 },
      { slot: 'orange', lightness: 0.8, chroma: 0.24 },
      { slot: 'blue', lightness: 0.7, chroma: 0.26 },
    ],
  },
  {
    name: 'neon cyber',
    family: 'neon',
    colors: [
      { slot: 'cyan', lightness: 0.86, chroma: 0.19 },
      { slot: 'blue', lightness: 0.72, chroma: 0.27 },
      { slot: 'violet', lightness: 0.74, chroma: 0.28 },
      { slot: 'magenta', lightness: 0.8, chroma: 0.31 },
      { slot: 'red', lightness: 0.75, chroma: 0.28 },
      { slot: 'green', lightness: 0.84, chroma: 0.29 },
    ],
  },
  {
    name: 'neon lime',
    family: 'neon',
    colors: [
      { slot: 'yellow', lightness: 0.93, chroma: 0.23 },
      { slot: 'green', lightness: 0.85, chroma: 0.3 },
      { slot: 'cyan', lightness: 0.87, chroma: 0.18 },
      { slot: 'blue', lightness: 0.71, chroma: 0.25 },
      { slot: 'magenta', lightness: 0.79, chroma: 0.3 },
      { slot: 'orange', lightness: 0.82, chroma: 0.25 },
    ],
  },
  {
    name: 'neon sunset',
    family: 'neon',
    colors: [
      { slot: 'red', lightness: 0.74, chroma: 0.27 },
      { slot: 'orange', lightness: 0.81, chroma: 0.24 },
      { slot: 'yellow', lightness: 0.91, chroma: 0.21 },
      { slot: 'magenta', lightness: 0.78, chroma: 0.3 },
      { slot: 'violet', lightness: 0.73, chroma: 0.27 },
      { slot: 'blue', lightness: 0.69, chroma: 0.25 },
    ],
  },

  // Pastel
  {
    name: 'pastel candy',
    family: 'pastel',
    colors: [
      { slot: 'red', lightness: 0.88, chroma: 0.09 },
      { slot: 'orange', lightness: 0.91, chroma: 0.08 },
      { slot: 'yellow', lightness: 0.95, chroma: 0.09 },
      { slot: 'green', lightness: 0.9, chroma: 0.08 },
      { slot: 'cyan', lightness: 0.92, chroma: 0.06 },
      { slot: 'magenta', lightness: 0.87, chroma: 0.1 },
    ],
  },
  {
    name: 'pastel garden',
    family: 'pastel',
    colors: [
      { slot: 'green', lightness: 0.89, chroma: 0.07 },
      { slot: 'cyan', lightness: 0.91, chroma: 0.05 },
      { slot: 'blue', lightness: 0.84, chroma: 0.06 },
      { slot: 'violet', lightness: 0.85, chroma: 0.08 },
      { slot: 'magenta', lightness: 0.88, chroma: 0.09 },
      { slot: 'yellow', lightness: 0.94, chroma: 0.08 },
    ],
  },
  {
    name: 'pastel sky',
    family: 'pastel',
    colors: [
      { slot: 'blue', lightness: 0.86, chroma: 0.07 },
      { slot: 'cyan', lightness: 0.93, chroma: 0.05 },
      { slot: 'violet', lightness: 0.87, chroma: 0.08 },
      { slot: 'magenta', lightness: 0.9, chroma: 0.08 },
      { slot: 'orange', lightness: 0.93, chroma: 0.07 },
      { slot: 'yellow', lightness: 0.96, chroma: 0.07 },
    ],
  },
  {
    name: 'pastel bloom',
    family: 'pastel',
    colors: [
      { slot: 'red', lightness: 0.9, chroma: 0.08 },
      { slot: 'magenta', lightness: 0.89, chroma: 0.09 },
      { slot: 'violet', lightness: 0.86, chroma: 0.09 },
      { slot: 'blue', lightness: 0.85, chroma: 0.06 },
      { slot: 'green', lightness: 0.91, chroma: 0.06 },
      { slot: 'orange', lightness: 0.92, chroma: 0.08 },
    ],
  },

  // Deep
  {
    name: 'deep ocean',
    family: 'deep',
    colors: [
      { slot: 'blue', lightness: 0.32, chroma: 0.13 },
      { slot: 'cyan', lightness: 0.42, chroma: 0.08 },
      { slot: 'green', lightness: 0.36, chroma: 0.09 },
      { slot: 'violet', lightness: 0.34, chroma: 0.14 },
      { slot: 'magenta', lightness: 0.38, chroma: 0.15 },
      { slot: 'red', lightness: 0.36, chroma: 0.14 },
    ],
  },
  {
    name: 'deep ember',
    family: 'deep',
    colors: [
      { slot: 'red', lightness: 0.38, chroma: 0.16 },
      { slot: 'orange', lightness: 0.44, chroma: 0.14 },
      { slot: 'yellow', lightness: 0.5, chroma: 0.12 },
      { slot: 'magenta', lightness: 0.37, chroma: 0.15 },
      { slot: 'violet', lightness: 0.33, chroma: 0.13 },
      { slot: 'green', lightness: 0.35, chroma: 0.08 },
    ],
  },
  {
    name: 'deep forest',
    family: 'deep',
    colors: [
      { slot: 'green', lightness: 0.34, chroma: 0.1 },
      { slot: 'cyan', lightness: 0.4, chroma: 0.07 },
      { slot: 'blue', lightness: 0.3, chroma: 0.12 },
      { slot: 'violet', lightness: 0.32, chroma: 0.12 },
      { slot: 'yellow', lightness: 0.48, chroma: 0.12 },
      { slot: 'red', lightness: 0.35, chroma: 0.13 },
    ],
  },
  {
    name: 'deep royal',
    family: 'deep',
    colors: [
      { slot: 'violet', lightness: 0.35, chroma: 0.15 },
      { slot: 'magenta', lightness: 0.39, chroma: 0.16 },
      { slot: 'blue', lightness: 0.31, chroma: 0.14 },
      { slot: 'cyan', lightness: 0.41, chroma: 0.08 },
      { slot: 'red', lightness: 0.37, chroma: 0.15 },
      { slot: 'orange', lightness: 0.43, chroma: 0.13 },
    ],
  },
];
