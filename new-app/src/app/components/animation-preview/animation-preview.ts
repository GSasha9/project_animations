import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  signal,
  input,
} from '@angular/core';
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
  isObserverVisible = signal(false);
  isDessertPlaying = signal(true);
  isDessertResetting = signal(false);
  readonly dessertCards = [
    { image: 'images/cake1.png', label: 'Торт' },
    { image: 'images/cake2.png', label: 'Пирожное' },
    { image: 'images/cake3.png', label: 'Пончик' },
  ];

  @ViewChild('observerViewport') private observerViewport?: ElementRef<HTMLElement>;
  @ViewChild('observerTarget')
  set observerTarget(target: ElementRef<HTMLElement> | undefined) {
    this.observer?.disconnect();
    this.observer = undefined;
    this.isObserverVisible.set(false);

    const viewport = this.observerViewport?.nativeElement;
    if (this.kind() !== 'dessert-observer' || !target || !viewport) return;

    if (typeof IntersectionObserver === 'undefined') {
      this.isObserverVisible.set(true);
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => this.isObserverVisible.set(entry.isIntersecting),
      { root: viewport, threshold: 0.15 },
    );
    this.observer.observe(target.nativeElement);
  }

  private observer?: IntersectionObserver;
  private replayTimer: ReturnType<typeof setTimeout> | undefined;

  ngOnDestroy(): void {
    if (this.replayTimer) clearTimeout(this.replayTimer);
    this.observer?.disconnect();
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

  toggleObserverDemo(): void {
    const viewport = this.observerViewport?.nativeElement;
    if (!viewport) return;

    if (this.isObserverVisible()) {
      this.isObserverVisible.set(false);
      viewport.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
    if (!this.observer) this.isObserverVisible.set(true);
  }

  replayDesserts(): void {
    this.isDessertPlaying.set(false);
    this.isDessertResetting.set(true);
    if (this.replayTimer) clearTimeout(this.replayTimer);
    this.replayTimer = setTimeout(() => {
      this.isDessertResetting.set(false);
      this.isDessertPlaying.set(true);
      this.replayTimer = undefined;
    }, 100);
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
