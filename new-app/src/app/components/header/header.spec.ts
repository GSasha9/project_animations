import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render logo and navigation links', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.logo')?.textContent).toContain('Bakery');
    expect(compiled.querySelectorAll('#desktop-navigation a').length).toBe(4);
    expect(compiled.querySelector('#desktop-navigation a')?.textContent).toContain('Home');
  });

  it('should capture the header height when scrolling starts', () => {
    const topbar = fixture.nativeElement.querySelector('.topbar') as HTMLElement;

    Object.defineProperty(topbar, 'offsetHeight', { configurable: true, value: 80 });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 1 });
    component.onWindowScroll();

    expect(component.isScrolled).toBe(true);
    expect(component.headerHeight).toBe(80);

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    component.onWindowScroll();

    expect(component.isScrolled).toBe(false);
  });

  it('should lock page scroll while the mobile menu is open', () => {
    document.body.classList.remove('header-menu-open');
    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    dialog.showModal = vi.fn(() => dialog.setAttribute('open', ''));
    dialog.close = vi.fn(() => dialog.removeAttribute('open'));

    component.openMenu();

    expect(dialog.showModal).toHaveBeenCalledOnce();
    expect(dialog.open).toBe(true);
    expect(document.body.classList.contains('header-menu-open')).toBe(true);

    component.closeMenu();

    expect(dialog.close).toHaveBeenCalledOnce();
    expect(dialog.open).toBe(false);
    expect(document.body.classList.contains('header-menu-open')).toBe(false);
  });
});
