import type { Palette } from '../../../core/models/palette';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { readableInk } from '../../utils/color';

@Component({
  selector: 'app-palette-card',
  imports: [RouterLink],
  templateUrl: './palette-card.html',
})
export class PaletteCard {
  palette = input.required<Palette>();
  private changes = inject(ChangeDetectorRef);
  private dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  // The dialog exists only while open, so a long list stays light.
  opened = signal(false);
  status = signal('');
  ink = readableInk;
  open() {
    this.opened.set(true);
    // Render now, so the dialog is open before the next key press.
    this.changes.detectChanges();
    this.dialog()?.nativeElement.showModal();
  }
  closed() {
    this.opened.set(false);
    this.status.set('');
  }
  backdrop(event: MouseEvent) {
    const dialog = this.dialog()?.nativeElement;
    if (dialog && event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      )
        dialog.close();
    }
  }
  async copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      this.status.set('Copied to clipboard.');
    } catch {
      this.status.set('Copy unavailable. Select and copy the HEX codes above.');
    }
  }
}
