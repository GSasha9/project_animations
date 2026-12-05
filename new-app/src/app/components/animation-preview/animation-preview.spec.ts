import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { AnimationPreviewComponent } from './animation-preview';

class MockIntersectionObserver {
  static latest: MockIntersectionObserver | undefined;

  readonly root: Element | Document | null;
  readonly rootMargin: string;
  readonly thresholds: ReadonlyArray<number>;
  readonly observe = vi.fn();
  readonly unobserve = vi.fn();
  readonly disconnect = vi.fn();

  constructor(
    readonly callback: IntersectionObserverCallback,
    options: IntersectionObserverInit = {},
  ) {
    MockIntersectionObserver.latest = this;
    this.root = options.root ?? null;
    this.rootMargin = options.rootMargin ?? '0px';
    const threshold = options.threshold ?? 0;
    this.thresholds = Array.isArray(threshold) ? threshold : [threshold];
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

describe('AnimationPreviewComponent', () => {
  let fixture: ComponentFixture<AnimationPreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnimationPreviewComponent],
    }).compileComponents();
  });

  afterEach(() => {
    fixture?.destroy();
    MockIntersectionObserver.latest = undefined;
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('reveals the observer demo target when it enters its scroll viewport', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    fixture = TestBed.createComponent(AnimationPreviewComponent);
    fixture.componentRef.setInput('kind', 'button-hover');
    fixture.detectChanges();
    fixture.componentRef.setInput('kind', 'dessert-observer');
    fixture.detectChanges();

    const viewport = fixture.nativeElement.querySelector('.observer-viewport') as HTMLElement;
    const target = fixture.nativeElement.querySelector('.observer-target') as HTMLElement;
    const observer = MockIntersectionObserver.latest;
    expect(observer?.root).toBe(viewport);
    expect(observer?.observe).toHaveBeenCalledWith(target);
    expect(target.classList).not.toContain('is-visible');

    const entry: IntersectionObserverEntry = {
      boundingClientRect: new DOMRect(0, 0, 10, 10),
      intersectionRatio: 1,
      intersectionRect: new DOMRect(0, 0, 10, 10),
      isIntersecting: true,
      rootBounds: null,
      target,
      time: 0,
    };
    if (observer) observer.callback([entry], observer);
    fixture.detectChanges();

    expect(target.classList).toContain('is-visible');
  });

  it('replays the staggered dessert entrance when requested', () => {
    vi.useFakeTimers();
    fixture = TestBed.createComponent(AnimationPreviewComponent);
    fixture.componentRef.setInput('kind', 'dessert-stagger');
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelector('.stagger-cards') as HTMLElement;
    const button = fixture.nativeElement.querySelector('.stagger-demo button') as HTMLButtonElement;

    expect(cards.classList).toContain('is-playing');
    button.click();
    fixture.detectChanges();
    expect(cards.classList).not.toContain('is-playing');
    expect(cards.classList).toContain('is-resetting');

    vi.advanceTimersByTime(100);
    fixture.detectChanges();
    expect(cards.classList).toContain('is-playing');
    expect(cards.classList).not.toContain('is-resetting');
  });
});
