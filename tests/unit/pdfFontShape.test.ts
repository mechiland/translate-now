import { describe, expect, it } from 'vitest';
import { classifyFont } from '@/lib/pdf/fonts';
import { stemFoot } from '@/lib/pdf/fontShape';

const W = 120;
const H = 120;

/** Alpha bitmap from filled rectangles [x0, x1, y0, y1] (inclusive). */
function bitmap(rects: [number, number, number, number][]): Uint8ClampedArray {
  const a = new Uint8ClampedArray(W * H);
  for (const [x0, x1, y0, y1] of rects) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) a[y * W + x] = 255;
  }
  return a;
}

describe('stemFoot', () => {
  it('sees serifs on both sides of the foot', () => {
    // Serif `I`: stem plus a slab at the top and the bottom.
    const I = bitmap([
      [50, 60, 20, 90],
      [42, 68, 20, 24],
      [42, 68, 86, 90],
    ]);
    expect(stemFoot(I, W, H)).toBe('serif');
  });

  it('sees a plain stem as sans', () => {
    expect(stemFoot(bitmap([[50, 60, 20, 90]]), W, H)).toBe('sans');
    // Sans `i`: the dot is skipped.
    expect(
      stemFoot(
        bitmap([
          [50, 60, 10, 18],
          [50, 60, 30, 90],
        ]),
        W,
        H,
      ),
    ).toBe('sans');
  });

  it('follows leaning stems', () => {
    // Italic sans `l`: a stem leaning right, no foot.
    const rects: [number, number, number, number][] = [];
    for (let y = 20; y <= 90; y++) {
      const x = 40 + Math.round((90 - y) * 0.25);
      rects.push([x, x + 9, y, y]);
    }
    expect(stemFoot(bitmap(rects), W, H)).toBe('sans');
  });

  it('abstains on one-sided tails and tiny glyphs', () => {
    expect(
      stemFoot(
        bitmap([
          [50, 60, 20, 90],
          [50, 72, 84, 90],
        ]),
        W,
        H,
      ),
    ).toBeUndefined();
    expect(stemFoot(bitmap([[50, 52, 80, 90]]), W, H)).toBeUndefined();
    expect(stemFoot(new Uint8ClampedArray(W * H), W, H)).toBeUndefined();
  });
});

describe('classifyFont with glyph shapes', () => {
  it('measures only fonts the name says nothing about', () => {
    let calls = 0;
    const shape = () => {
      calls++;
      return 'serif' as const;
    };
    expect(classifyFont({ name: 'ArialMT' }, shape).family).toBe('sans');
    expect(calls).toBe(0);
    expect(classifyFont({ name: 'ABCDEF+F12' }, shape).family).toBe('serif');
    expect(calls).toBe(1);
  });

  it('falls back to pdf.js flags when the glyphs say nothing', () => {
    expect(classifyFont({ name: 'F1', isSerifFont: true }, () => undefined).family).toBe('serif');
    expect(classifyFont({ name: 'F1' }, () => undefined).family).toBe('sans');
  });
});
