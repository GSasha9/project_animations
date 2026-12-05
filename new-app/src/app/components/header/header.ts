import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { AnimationHint } from '../animation-hint/animation-hint';

@Component({
  selector: 'app-header',
  imports: [AnimationHint, NgTemplateOutlet],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit, OnDestroy {
  @ViewChild('topbar', { static: true }) private topbar!: ElementRef<HTMLElement>;
  @ViewChild('mobileMenu', { static: true }) private mobileMenu!: ElementRef<HTMLDialogElement>;

  isMenuOpen = false;
  isScrolled = false;
  headerHeight = 0;
  private isPageScrollLocked = false;

  ngOnInit(): void {
    this.updateScrolledState();
  }

  ngOnDestroy(): void {
    const dialog = this.mobileMenu.nativeElement;
    if (dialog.open) {
      dialog.close();
    }
    this.unlockPageScroll();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScrolledState();
  }

  private updateScrolledState(): void {
    const isScrolled = typeof window !== 'undefined' && window.scrollY > 0;

    if (isScrolled && !this.isScrolled) {
      this.headerHeight = this.topbar.nativeElement.offsetHeight;
    }

    this.isScrolled = isScrolled;
  }

  openMenu(): void {
    const dialog = this.mobileMenu.nativeElement;

    if (dialog.open) {
      return;
    }

    dialog.showModal();
    this.isMenuOpen = true;
    this.lockPageScroll();
  }

  closeMenu(): void {
    const dialog = this.mobileMenu.nativeElement;

    this.isMenuOpen = false;
    if (dialog.open) {
      dialog.close();
    }
    this.unlockPageScroll();
  }

  onMenuDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeMenu();
    }
  }

  onMenuDialogClose(): void {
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
