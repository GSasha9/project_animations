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
});
