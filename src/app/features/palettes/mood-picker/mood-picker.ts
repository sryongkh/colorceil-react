import type { Palette } from '../../../core/models/palette';
import { Component, computed, input, signal } from '@angular/core';
import { PaletteCard } from '../../../shared/components/palette-card/palette-card';
import {
  describeColors,
  FEELINGS,
  recommend,
  type Feeling,
  type MoodGoal,
} from '../../../shared/utils/mood';

@Component({
  selector: 'app-mood-picker',
  imports: [PaletteCard],
  templateUrl: './mood-picker.html',
})
export class MoodPicker {
  palettes = input.required<Palette[]>();
  feelings = FEELINGS;
  describe = describeColors;
  // Kept in memory only: a feeling is personal, so it never reaches the URL, storage, or API.
  feeling = signal<Feeling | null>(null);
  goal = signal<MoodGoal>('match');
  picks = computed(() => {
    const feeling = this.feeling();
    return feeling ? recommend(this.palettes(), feeling, this.goal()) : [];
  });
  choose(feeling: Feeling) {
    if (this.feeling() === feeling) {
      this.feeling.set(null);
      return;
    }
    this.feeling.set(feeling);
    this.goal.set(feeling.defaultGoal);
  }
}
