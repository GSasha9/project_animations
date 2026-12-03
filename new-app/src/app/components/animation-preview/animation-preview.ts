import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, input, signal } from '@angular/core';
import { AnimationPreviewKind } from '../../data/animations';

@Component({
  selector: 'app-animation-preview',
  imports: [DecimalPipe],
  templateUrl: './animation-preview.html',
  styleUrl: './animation-preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimationPreviewComponent implements OnDestroy {
  kind = input.required<AnimationPreviewKind>();

  rotation = signal(0);
  isHeaderScrolled = signal(false);
  isMenuOpen = signal(false);
  isWavePlaying = signal(true);
  private replayTimer: ReturnType<typeof setTimeout> | undefined;

  ngOnDestroy(): void {
    if (this.replayTimer) clearTimeout(this.replayTimer);
  }

  setRotation(event: Event): void {
    this.rotation.set(Number((event.target as HTMLInputElement).value));
  }

  replayWave(): void {
    this.isWavePlaying.set(false);
    if (this.replayTimer) clearTimeout(this.replayTimer);
    this.replayTimer = setTimeout(() => {
      this.isWavePlaying.set(true);
      this.replayTimer = undefined;
    }, 30);
  }
}
