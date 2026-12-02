import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { AnimationHint } from '../animation-hint/animation-hint';

@Component({
  selector: 'app-dessert-timeline',
  standalone: true,
  imports: [AnimationHint],
  templateUrl: './dessert-timeline.html',
  styleUrl: './dessert-timeline.scss',
})
export class DessertTimeline implements AfterViewInit, OnDestroy {
  @ViewChild('timelineLayout', { static: true }) private timelineLayout!: ElementRef<HTMLElement>;

  private observer?: IntersectionObserver;
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.elementRef.nativeElement.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        this.elementRef.nativeElement.classList.toggle('is-visible', entry.isIntersecting);
      },
      { threshold: 0.15 },
    );

    this.observer.observe(this.timelineLayout.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
