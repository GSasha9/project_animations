import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit, OnDestroy {
  isMenuOpen = false;
  isScrolled = false;
  private isPageScrollLocked = false;

  ngOnInit(): void {
    this.updateScrolledState();
  }

  ngOnDestroy(): void {
    this.unlockPageScroll();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScrolledState();
  }

  private updateScrolledState(): void {
    this.isScrolled = typeof window !== 'undefined' && window.scrollY > 0;
  }

  openMenu(): void {
    this.isMenuOpen = true;
    this.lockPageScroll();
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    this.unlockPageScroll();
  }

  private lockPageScroll(): void {
    if (typeof document === 'undefined' || this.isPageScrollLocked) {
      return;
    }

    document.body.classList.add('header-menu-open');
    this.isPageScrollLocked = true;
  }

  private unlockPageScroll(): void {
    if (typeof document === 'undefined' || !this.isPageScrollLocked) {
      return;
    }

    document.body.classList.remove('header-menu-open');
    this.isPageScrollLocked = false;
  }
}
