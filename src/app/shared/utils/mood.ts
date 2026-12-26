import type { Palette } from '../../core/models/palette';
import { hexToRgb } from './color';

/** How a palette looks overall. Lightness and vividness run 0–1; warmth runs -1 (cool) to 1 (warm). */
export interface ColorFeel {
  lightness: number;
  vividness: number;
  warmth: number;
}
export type FeelingId =
  | 'happy'
  | 'calm'
  | 'excited'
  | 'tired'
  | 'stressed'
  | 'down';
export type MoodGoal = 'match' | 'shift';

export interface Feeling {
  id: FeelingId;
  label: string;
  /** What "shift" means for this feeling, for example unwinding when stressed. */
  shiftLabel: string;
  defaultGoal: MoodGoal;
  match: ColorFeel;
  shift: ColorFeel;
  /** Whole search terms that mean this feeling. */
  words: string[];
}

const feel = (
  lightness: number,
  vividness: number,
  warmth: number,
): ColorFeel => ({ lightness, vividness, warmth });
const SUNNY = feel(0.78, 0.6, 0.5);
const SERENE = feel(0.82, 0.25, -0.2);
const ELECTRIC = feel(0.68, 0.85, 0.2);

// Starting points informed by color-emotion research (lighter reads as more pleasant,
// more saturated as more energetic), tuned by eye. These are suggestions, not measurements.
export const FEELINGS: Feeling[] = [
  {
    id: 'happy',
    label: 'Happy',
    shiftLabel: 'Slow it down',
    defaultGoal: 'match',
    match: SUNNY,
    shift: SERENE,
    words: ['happy', 'joy', 'joyful', 'cheerful', 'มีความสุข', 'สดใส'],
  },
  {
    id: 'calm',
    label: 'Calm',
    shiftLabel: 'Add a spark',
    defaultGoal: 'match',
    match: SERENE,
    shift: SUNNY,
    words: ['calm', 'relaxed', 'relaxing', 'peaceful', 'สงบ', 'ผ่อนคลาย'],
  },
  {
    id: 'excited',
    label: 'Excited',
    shiftLabel: 'Settle down',
    defaultGoal: 'match',
    match: ELECTRIC,
    shift: SERENE,
    words: ['excited', 'energetic', 'energy', 'playful', 'ตื่นเต้น', 'มีพลัง'],
  },
  {
    id: 'tired',
    label: 'Tired',
    shiftLabel: 'Recharge gently',
    defaultGoal: 'shift',
    match: feel(0.6, 0.15, 0.1),
    shift: feel(0.82, 0.35, 0.8),
    words: ['tired', 'sleepy', 'exhausted', 'เหนื่อย', 'ง่วง'],
  },
  {
    id: 'stressed',
    label: 'Stressed',
    shiftLabel: 'Help me unwind',
    defaultGoal: 'shift',
    match: feel(0.45, 0.7, 0.2),
    shift: feel(0.76, 0.2, -0.5),
    words: ['stressed', 'stress', 'anxious', 'overwhelmed', 'เครียด', 'กังวล'],
  },
  {
    id: 'down',
    label: 'Down',
    shiftLabel: 'Lift me up',
    defaultGoal: 'shift',
    match: feel(0.5, 0.25, -0.8),
    shift: SUNNY,
    words: ['down', 'sad', 'gloomy', 'lonely', 'เศร้า', 'เหงา'],
  },
];

const linear = (channel: number) => {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

/** Convert to OKLab, where equal steps look roughly equal to the eye. */
function toOklab(hex: string): [number, number, number] {
  const [r, g, b] = (hexToRgb(hex) ?? [0, 0, 0]).map(linear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

const VIVID_CHROMA = 0.22;
const WARMEST_HUE = (55 * Math.PI) / 180;

export function colorFeel(colors: readonly string[]): ColorFeel {
  if (!colors.length) return feel(0, 0, 0);
  let lightness = 0;
  let chroma = 0;
  let warm = 0;
  for (const [l, a, b] of colors.map(toOklab)) {
    lightness += l;
    chroma += Math.hypot(a, b);
    warm += a * Math.cos(WARMEST_HUE) + b * Math.sin(WARMEST_HUE);
  }
  const count = colors.length;
  return feel(
    lightness / count,
    Math.min(1, chroma / count / VIVID_CHROMA),
    // The constant keeps near-gray palettes neutral instead of amplifying a faint tint.
    warm / (chroma + 0.02 * count),
  );
}

// Lightness varies least between palettes, so it needs the largest weight.
const distance = (a: ColorFeel, b: ColorFeel) =>
  Math.hypot(
    2 * (a.lightness - b.lightness),
    a.vividness - b.vividness,
    0.5 * (a.warmth - b.warmth),
  );

/** The closest palettes first. Palettes with the same five colors appear once. */
export function recommend(
  palettes: readonly Palette[],
  feeling: Feeling,
  goal: MoodGoal,
  count = 3,
): Palette[] {
  const seen = new Set<string>();
  return palettes
    .map((palette) => ({
      palette,
      distance: distance(colorFeel(palette.colors), feeling[goal]),
    }))
    .sort((a, b) => a.distance - b.distance)
    .filter(({ palette }) => {
      const key = [...palette.colors].sort().join().toUpperCase();
      return !seen.has(key) && seen.add(key);
    })
    .slice(0, count)
    .map(({ palette }) => palette);
}

/** Plain words for a palette, for example "Light, soft, warm". */
export function describeColors(colors: readonly string[]): string {
  const { lightness, vividness, warmth } = colorFeel(colors);
  return [
    lightness > 0.72 ? 'Light' : lightness < 0.55 ? 'Deep' : 'Balanced',
    vividness > 0.6 ? 'vivid' : vividness < 0.4 ? 'soft' : 'colorful',
    warmth > 0.25 ? 'warm' : warmth < -0.25 ? 'cool' : 'mixed tones',
  ].join(', ');
}

export function feelingForTerm(term: string): Feeling | undefined {
  const word = term.trim().toLowerCase();
  return FEELINGS.find((feeling) => feeling.words.includes(word));
}
