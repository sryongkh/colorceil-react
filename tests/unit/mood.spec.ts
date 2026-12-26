import { describe, expect, it } from 'vitest';
import examples from '../../src/data/example-palettes.json';
import {
  colorFeel,
  describeColors,
  feelingForTerm,
  FEELINGS,
  recommend,
} from '../../src/app/shared/utils/mood';

const palettes = examples.map((p, i) => ({ ...p, _id: `example-${i}` }));
const feeling = (id: string) => FEELINGS.find((f) => f.id === id)!;
const names = (id: string, goal: 'match' | 'shift') =>
  recommend(palettes, feeling(id), goal).map((p) => p.name);

describe('colorFeel', () => {
  it('separates light from dark, vivid from gray, and warm from cool', () => {
    expect(colorFeel(['#FFFFFF']).lightness).toBeCloseTo(1, 2);
    expect(colorFeel(['#000000']).lightness).toBeCloseTo(0, 2);
    expect(colorFeel(['#808080']).vividness).toBeCloseTo(0, 2);
    expect(colorFeel(['#808080']).warmth).toBeCloseTo(0, 1);
    expect(colorFeel(['#FF0000']).vividness).toBe(1);
    expect(colorFeel(['#FF6A00']).warmth).toBeGreaterThan(0.8);
    expect(colorFeel(['#0077B6']).warmth).toBeLessThan(-0.8);
  });

  it('stays finite for empty input', () => {
    expect(colorFeel([])).toEqual({ lightness: 0, vividness: 0, warmth: 0 });
  });
});

describe('recommend', () => {
  it('returns fitting palettes for clear moods', () => {
    expect(names('excited', 'match')[0]).toBe('Summer postcard');
    expect(names('calm', 'match')).toContain('A little lavender');
    expect(names('stressed', 'match')[0]).toBe('After midnight');
    expect(names('stressed', 'shift')).not.toContain('After midnight');
  });

  it.each(FEELINGS.map((f) => [f.id]))('changes with the goal for %s', (id) => {
    expect(names(id, 'match')).not.toEqual(names(id, 'shift'));
  });

  it('skips repeated color sets and leaves the source untouched', () => {
    const copy = { ...palettes[7], _id: 'copy', colors: [...palettes[7].colors].reverse() };
    const source = [copy, ...palettes];
    const picks = recommend(source, feeling('excited'), 'match');
    expect(picks.filter((p) => p.name === 'Summer postcard')).toHaveLength(1);
    expect(picks).toHaveLength(3);
    expect(source[0]).toBe(copy);
  });

  it('returns what it has when the library is small', () => {
    expect(recommend([], feeling('happy'), 'match')).toEqual([]);
    expect(recommend(palettes.slice(0, 1), feeling('happy'), 'match')).toHaveLength(1);
  });
});

describe('mood words', () => {
  it.each([[' Calm ', 'calm'], ['sad', 'down'], ['เหนื่อย', 'tired'], ['เครียด', 'stressed']])(
    'maps %j to %s', (term, id) => expect(feelingForTerm(term)?.id).toBe(id),
  );

  it('ignores other searches', () => {
    expect(feelingForTerm('')).toBeUndefined();
    expect(feelingForTerm('ocean')).toBeUndefined();
    expect(feelingForTerm('calm office')).toBeUndefined();
  });

  it('describes palettes in plain words', () => {
    expect(describeColors(palettes[13].colors)).toBe('Light, soft, warm');
    expect(describeColors(palettes[6].colors)).toBe('Deep, vivid, cool');
  });
});
