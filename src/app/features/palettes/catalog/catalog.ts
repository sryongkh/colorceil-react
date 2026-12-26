import type { Palette } from '../../../core/models/palette';
import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Api, errorMessage } from '../../../core/services/api';
import { PaletteCard } from '../../../shared/components/palette-card/palette-card';
import { feelingForTerm, recommend } from '../../../shared/utils/mood';
import { MoodPicker } from '../mood-picker/mood-picker';

const PAGE_SIZE = 24;
const MOOD_RESULTS = 6;

@Component({
  selector: 'app-catalog',
  imports: [RouterLink, FormsModule, PaletteCard, MoodPicker],
  templateUrl: './catalog.html',
})
export class Catalog {
  private api = inject(Api);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private injector = inject(Injector);
  private grid = viewChild<ElementRef<HTMLElement>>('grid');
  mine = this.route.snapshot.routeConfig?.path === 'my-palettes';
  query = '';
  term = signal('');
  sort = signal('newest');
  palettes = signal<Palette[]>([]);
  loading = signal(true);
  error = signal('');
  deleting = signal('');
  limit = signal(PAGE_SIZE);
  private matches = computed(() => {
    const term = this.term().trim().toLowerCase();
    return this.palettes().filter((p) =>
      `${p.name} ${p.colors.join(' ')} ${p.tags.join(' ')}`
        .toLowerCase()
        .includes(term.replace(/^#(?![0-9a-f]{6}$)/i, '')),
    );
  });
  // A word such as "calm" rarely appears in a name or tag, so fall back to how the colors feel.
  mood = computed(() =>
    this.matches().length ? undefined : feelingForTerm(this.term()),
  );
  filtered = computed(() => {
    const mood = this.mood();
    if (mood) return recommend(this.palettes(), mood, 'match', MOOD_RESULTS);
    return [...this.matches()].sort((a, b) =>
      this.sort() === 'name'
        ? a.name.localeCompare(b.name)
        : this.sort() === 'oldest'
          ? (a.createdAt ?? '').localeCompare(b.createdAt ?? '')
          : (b.createdAt ?? '').localeCompare(a.createdAt ?? ''),
    );
  });
  shown = computed(() => this.filtered().slice(0, this.limit()));
  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((p) => {
      this.query = p.get('q') ?? '';
      this.term.set(this.query);
      this.limit.set(PAGE_SIZE);
    });
    void this.load();
  }
  search() {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: this.query.trim() || null },
    });
  }
  sortBy(order: string) {
    this.sort.set(order);
    this.limit.set(PAGE_SIZE);
  }
  showMore() {
    const firstNew = this.limit();
    this.limit.update((limit) => limit + PAGE_SIZE);
    // Continue from the first new card, since the button moves or disappears.
    afterNextRender(
      () =>
        this.grid()
          ?.nativeElement.querySelectorAll<HTMLElement>('.palette-card')
          [firstNew]?.focus(),
      { injector: this.injector },
    );
  }
  async load() {
    this.loading.set(true);
    this.error.set('');
    try {
      this.palettes.set((await this.api.palettes(this.mine)).palettes);
    } catch (e) {
      this.error.set(errorMessage(e));
    } finally {
      this.loading.set(false);
    }
  }
  async delete(palette: Palette) {
    if (!confirm(`Delete “${palette.name}”?`)) return;
    this.deleting.set(palette._id);
    try {
      await this.api.delete(palette._id);
      this.palettes.update((p) => p.filter((x) => x._id !== palette._id));
    } catch (e) {
      this.error.set(errorMessage(e));
    } finally {
      this.deleting.set('');
    }
  }
}
