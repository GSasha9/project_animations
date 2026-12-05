import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach } from 'vitest';
import { vi } from 'vitest';
import { AnimationHint } from './animation-hint';

describe('AnimationHint', () => {
  let component: AnimationHint;
  let fixture: ComponentFixture<AnimationHint>;

  beforeEach(async () => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    await TestBed.configureTestingModule({
      imports: [AnimationHint],
    }).compileComponents();

    fixture = TestBed.createComponent(AnimationHint);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    document.querySelector('header.topbar')?.remove();
    vi.restoreAllMocks();
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open and close', () => {
    component.open();
    expect(component.isOpen).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.documentElement.style.overflow).toBe('hidden');

    component.close();
    expect(component.isOpen).toBe(false);
    expect(document.body.style.overflow).toBe('');
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('should keep scrolling locked until all open hints are closed', () => {
    const secondFixture = TestBed.createComponent(AnimationHint);
    const secondComponent = secondFixture.componentInstance;

    component.open();
    secondComponent.open();
    component.close();
    expect(document.body.style.overflow).toBe('hidden');

    secondComponent.close();
    expect(document.body.style.overflow).toBe('');
    secondFixture.destroy();
  });

  it('should toggle by click', () => {
    component.toggleOnClick();
    expect(component.isOpen).toBe(true);
    component.toggleOnClick();
    expect(component.isOpen).toBe(false);
  });

  it('should close another hint when a new hint opens', () => {
    const secondFixture = TestBed.createComponent(AnimationHint);
    const secondComponent = secondFixture.componentInstance;

    component.open();
    secondComponent.open();

    expect(component.isOpen).toBe(false);
    expect(secondComponent.isOpen).toBe(true);
    secondFixture.destroy();
  });

  it('should close after the pointer leaves the hint', () => {
    component.isOpen = true;
    vi.useFakeTimers();

    component.onMouseLeave();
    vi.advanceTimersByTime(140);

    expect(component.isOpen).toBe(false);
    vi.useRealTimers();
  });

  it('should close when the pointer moves outside the component', () => {
    component.isOpen = true;
    vi.useFakeTimers();

    component.onDocumentPointerMove(new PointerEvent('pointermove', { pointerType: 'mouse' }));
    vi.advanceTimersByTime(140);

    expect(component.isOpen).toBe(false);
    vi.useRealTimers();
  });

  it('should close when clicking outside the component', () => {
    component.open();

    document.body.click();

    expect(component.isOpen).toBe(false);
  });

  it('should place the panel below a fixed header when its preferred position overlaps it', () => {
    const header = document.createElement('header');
    header.className = 'topbar';
    header.style.position = 'fixed';
    document.body.append(header);
    vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 400, 80));

    const marker = fixture.nativeElement.querySelector('.hint-dot') as HTMLElement;
    vi.spyOn(marker, 'getBoundingClientRect').mockReturnValue(new DOMRect(180, 140, 20, 20));
    const dot = marker.querySelector('span') as HTMLElement;
    vi.spyOn(dot, 'getBoundingClientRect').mockReturnValue(new DOMRect(180, 140, 20, 20));
    const panel = fixture.nativeElement.querySelector('.hint-panel') as HTMLElement;
    Object.defineProperty(panel, 'offsetWidth', { configurable: true, value: 200 });
    Object.defineProperty(panel, 'offsetHeight', { configurable: true, value: 60 });
    component.placement = 'top';
    component['updatePosition']();

    expect(component.resolvedPlacement).toBe('bottom');
    expect(Number.parseFloat(component.panelStyle['top'])).toBeGreaterThanOrEqual(92);
  });

  it('should keep a clearance below a fixed header', () => {
    const header = document.createElement('header');
    header.className = 'topbar';
    header.style.position = 'fixed';
    document.body.append(header);
    vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 400, 80));

    const marker = fixture.nativeElement.querySelector('.hint-dot') as HTMLElement;
    vi.spyOn(marker, 'getBoundingClientRect').mockReturnValue(new DOMRect(180, 40, 20, 20));
    const dot = marker.querySelector('span') as HTMLElement;
    vi.spyOn(dot, 'getBoundingClientRect').mockReturnValue(new DOMRect(180, 40, 20, 20));
    const panel = fixture.nativeElement.querySelector('.hint-panel') as HTMLElement;
    Object.defineProperty(panel, 'offsetWidth', { configurable: true, value: 200 });
    Object.defineProperty(panel, 'offsetHeight', { configurable: true, value: 60 });

    component.open();
    component['updatePosition']();

    expect(component.isOpen).toBe(true);
    expect(Number.parseFloat(component.panelStyle['top'])).toBeGreaterThanOrEqual(92);
  });
});
