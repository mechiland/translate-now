/**
 * What a PDF font looks like, measured from its glyphs.
 *
 * Font names only help for fonts someone has listed. When the name says nothing, the glyphs
 * pdf.js loaded to render the page do: serif fonts have feet at the bottom of `I`, `l` and `i`
 * that stick out on both sides of the stem, sans fonts end the stem square, and monospace
 * fonts give `i` as much room as `m`.
 */

import type { FontFamilyClass } from './fonts';

/** Glyphs drawn this tall (in px) leave serifs several pixels wide. */
const SIZE = 100;
const STEM_LETTERS = ['I', 'l', 'i'];

/**
 * Serif or sans, from a glyph with one vertical stem standing on the baseline (`I`, `l`,
 * `i`), drawn as an alpha bitmap. `undefined` when the glyph doesn't tell (too small, or a
 * tail on one side only, as in italic `l`).
 */
export function stemFoot(
  alpha: ArrayLike<number>,
  width: number,
  height: number,
): 'serif' | 'sans' | undefined {
  const left: number[] = [];
  const right: number[] = [];
  for (let y = 0; y < height; y++) {
    let l = -1;
    let r = -1;
    for (let x = 0; x < width; x++) {
      if (alpha[y * width + x]! >= 128) {
        if (l < 0) l = x;
        r = x;
      }
    }
    left.push(l);
    right.push(r);
  }
  // The stem: the lowest run of inked rows (skips the dot of `i`).
  let bottom = height - 1;
  while (bottom >= 0 && left[bottom]! < 0) bottom--;
  let top = bottom;
  while (top > 0 && left[top - 1]! >= 0) top--;
  const n = bottom - top + 1;
  if (bottom < 0 || n < 30) return undefined;

  // Stem edges over its middle, as lines (italic stems lean).
  const fit = (edge: number[]) => {
    const ys: number[] = [];
    for (let y = top + Math.round(n * 0.3); y <= top + Math.round(n * 0.7); y++) ys.push(y);
    const my = ys.reduce((s, y) => s + y, 0) / ys.length;
    const mx = ys.reduce((s, y) => s + edge[y]!, 0) / ys.length;
    let num = 0;
    let den = 0;
    for (const y of ys) {
      num += (y - my) * (edge[y]! - mx);
      den += (y - my) ** 2;
    }
    const slope = den ? num / den : 0;
    return (y: number) => mx + slope * (y - my);
  };
  const fitLeft = fit(left);
  const fitRight = fit(right);
  const mid = top + Math.round(n / 2);
  const stem = fitRight(mid) - fitLeft(mid) + 1;
  if (stem < 2) return undefined;

  let outLeft = 0;
  let outRight = 0;
  for (let y = bottom - Math.max(2, Math.round(n * 0.12)) + 1; y <= bottom; y++) {
    outLeft = Math.max(outLeft, fitLeft(y) - left[y]!);
    outRight = Math.max(outRight, right[y]! - fitRight(y));
  }
  const min = Math.max(2, 0.25 * stem);
  if (outLeft >= min && outRight >= min) return 'serif';
  if (outLeft < min / 2 && outRight < min / 2) return 'sans';
  return undefined;
}

let canvas: HTMLCanvasElement | OffscreenCanvas | undefined;
const cache = new Map<string, FontFamilyClass | undefined>();

function context(): CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null {
  canvas ??=
    typeof OffscreenCanvas !== 'undefined'
      ? new OffscreenCanvas(SIZE * 2, SIZE * 2)
      : Object.assign(document.createElement('canvas'), { width: SIZE * 2, height: SIZE * 2 });
  return canvas.getContext('2d', { willReadFrequently: true }) as
    CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
}

/** Whether pdf.js has loaded the font under `family` into the document. */
function loaded(family: string): boolean {
  for (const face of document.fonts) {
    if (face.status === 'loaded' && face.family.replace(/^["']|["']$/g, '') === family) {
      return true;
    }
  }
  return false;
}

/**
 * The class of a font pdf.js loaded as `family` (its `loadedName`), from its glyphs; or
 * `undefined` when it isn't loaded or has none of the glyphs to look at.
 */
export function measureFontFamily(family: string): FontFamilyClass | undefined {
  if (cache.has(family)) return cache.get(family);
  let result: FontFamilyClass | undefined;
  try {
    result = measure(family);
  } catch {
    result = undefined;
  }
  cache.set(family, result);
  return result;
}

function measure(family: string): FontFamilyClass | undefined {
  if (typeof document === 'undefined' || !loaded(family)) return undefined;
  const ctx = context();
  if (!ctx) return undefined;
  const css = family.replace(/["\\]/g, '');
  /**
   * Advance width of `ch`, if the font has it: a glyph it lacks falls back to another font,
   * which differs between a serif and a monospace fallback.
   */
  const advance = (ch: string): number | undefined => {
    ctx.font = `${SIZE}px "${css}", serif`;
    const a = ctx.measureText(ch).width;
    ctx.font = `${SIZE}px "${css}", monospace`;
    const b = ctx.measureText(ch).width;
    return Math.abs(a - b) < 0.01 && a > 0 ? a : undefined;
  };

  const wi = advance('i');
  const wm = advance('m');
  if (wi && wm && Math.abs(wi - wm) < 0.02 * wm) return 'mono';

  const { width, height } = ctx.canvas;
  let serif = 0;
  let sans = 0;
  for (const ch of STEM_LETTERS) {
    if (advance(ch) === undefined) continue;
    ctx.clearRect(0, 0, width, height);
    ctx.font = `${SIZE}px "${css}"`;
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#000';
    ctx.fillText(ch, SIZE / 2, SIZE * 1.4);
    const rgba = ctx.getImageData(0, 0, width, height).data;
    const alpha = new Uint8ClampedArray(width * height);
    for (let i = 0; i < alpha.length; i++) alpha[i] = rgba[i * 4 + 3]!;
    const vote = stemFoot(alpha, width, height);
    if (vote === 'serif') serif++;
    else if (vote === 'sans') sans++;
  }
  if (serif > sans) return 'serif';
  if (sans > serif) return 'sans';
  return undefined;
}
