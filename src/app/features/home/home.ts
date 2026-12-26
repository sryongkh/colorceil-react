import type { Palette } from '../../core/models/palette';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../../core/services/api';
import { PaletteCard } from '../../shared/components/palette-card/palette-card';
import {
  FAQS,
  MOOD_TAGS,
  SITE_FEATURES,
} from '../../core/config/site-info';
import examples from '../../../data/example-palettes.json';

@Component({
  selector: 'app-home',
  imports: [RouterLink, PaletteCard],
  templateUrl: './home.html',
})
export class Home {
  private api = inject(Api);
  offline = signal(false);
  palettes = signal<Palette[]>(
    examples.slice(0, 9).map((p, i) => ({ ...p, _id: `example-${i}` })),
  );
  totalExamples = examples.length;
  rainbow = examples[0].colors;
  collections = [
    {
      tag: 'pastel',
      image: '/assets/image_1.png',
      note: 'Soft, airy combinations for editorial and lifestyle designs.',
    },
    {
      tag: 'bright',
      image: '/assets/image_2.png',
      note: 'High-energy accents built to stand out on posters and apps.',
    },
    {
      tag: 'nature',
      image: '/assets/image_3.png',
      note: 'Grounded botanical and organic tones for calm interfaces.',
    },
  ];
  tags = MOOD_TAGS;
  features = SITE_FEATURES;
  faqPreview = FAQS.slice(0, 4);
  constructor() {
    this.api
      .palettes(false, 9)
      .then(({ palettes }) => this.palettes.set(palettes))
      .catch(() => this.offline.set(true));
  }
}
