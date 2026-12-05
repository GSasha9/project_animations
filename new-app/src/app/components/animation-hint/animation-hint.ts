import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
  inject,
} from '@angular/core';
import { NgStyle } from '@angular/common';
import { RouterLink } from '@angular/router';

export type AnimationHintPlacement = 'top' | 'bottom' | 'left' | 'right';

const HINT_ID_PREFIX_LENGTH = 2;
const HINT_ID_LENGTH = 8;
const POINTER_CLOSE_DELAY_MS = 100;
const PANEL_MARKER_GAP_PX = 6;
const VIEWPORT_EDGE_PADDING_PX = 12;

@Component({
  selector: 'animation-hint',
  standalone: true,
  imports: [NgStyle, RouterLink],
  templateUrl: './animation-hint.html',
  styleUrl: './animation-hint.scss',
})
export class AnimationHint implements OnInit, OnDestroy {
  private static scrollLockCount = 0;
  private static originalBodyOverflow = '';
  private static originalDocumentOverflow = '';
  private static openHints = new Set<AnimationHint>();

  @Input() title = 'Интересная анимация';
  @Input() description = '';
  @Input() codeUrl = '';
  @Input() placement: AnimationHintPlacement = 'top';
  @Input() openOnHover = true;
  @Input() openOnClick = true;
  @Input() pulse = true;

  @ViewChild('panel') panel?: ElementRef<HTMLElement>;

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private hasScrollLock = false;
  isOpen = false;
  resolvedPlacement: AnimationHintPlacement = this.placement;
  panelStyle: Record<string, string> = {};
  private closeTimer: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    if (!this.host.nativeElement.dataset['hintId']) {
      this.host.nativeElement.dataset['hintId'] = `${Math.random()
        .toString(36)
        .slice(HINT_ID_PREFIX_LENGTH, HINT_ID_PREFIX_LENGTH + HINT_ID_LENGTH)}`;
    }
  }

  ngOnDestroy(): void {
    this.clearCloseTimer();
    AnimationHint.openHints.delete(this);
    this.releaseScrollLock();
  }

  get panelId(): string {
    return `animation-hint-panel-${this.host.nativeElement.dataset['hintId'] ?? ''}`;
  }

  get isExternalLink(): boolean {
    return /^https?:\/\//i.test(this.codeUrl);
  }

  onMouseEnter(): void {
    if (!this.openOnHover) return;
    this.clearCloseTimer();
    this.open();
  }

  onMouseLeave(): void {
    this.scheduleClose();
  }

  onPanelEnter(): void {
    this.clearCloseTimer();
  }

  onPanelLeave(): void {
    this.scheduleClose();
  }

  toggleOnClick(): void {
    if (!this.openOnClick) return;
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  onFocus(): void {
    this.clearCloseTimer();
    this.open();
  }

  onBlur(event: FocusEvent): void {
    const nextTarget = event.relatedTarget as Node | null;
    if (nextTarget && this.host.nativeElement.contains(nextTarget)) return;
    this.close();
  }

  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.isOpen) {
      event.preventDefault();
      this.close();
      const hostElement = this.host.nativeElement as HTMLElement;
      (hostElement.querySelector('button') as HTMLButtonElement | null)?.focus();
    }
  }

  @HostListener('window:resize')
  @HostListener('window:scroll')
  onViewportChange(): void {
    if (this.isOpen) this.updatePosition();
  }

  @HostListener('document:pointermove', ['$event'])
  onDocumentPointerMove(event: PointerEvent): void {
    if (!this.isOpen || event.pointerType === 'touch') return;

    const target = event.target;
    if (target instanceof Node && this.host.nativeElement.contains(target)) {
      this.clearCloseTimer();
      return;
    }

    this.scheduleClose();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen) return;

    const target = event.target;
    if (!(target instanceof Node) || !this.host.nativeElement.contains(target)) {
      this.close();
    }
  }

  @HostListener('window:blur')
  onWindowBlur(): void {
    this.close();
  }

  open(): void {
    if (this.isOpen) return;
    AnimationHint.openHints.forEach((hint) => {
      if (hint !== this) hint.close();
    });
    this.isOpen = true;
    AnimationHint.openHints.add(this);
    this.acquireScrollLock();
    this.resolvedPlacement = this.placement;
    requestAnimationFrame(() => this.updatePosition());
  }

  close(): void {
    this.clearCloseTimer();
    if (!this.isOpen) return;
    this.isOpen = false;
    AnimationHint.openHints.delete(this);
    this.releaseScrollLock();
  }

  private acquireScrollLock(): void {
    if (this.hasScrollLock) return;

    if (AnimationHint.scrollLockCount === 0) {
      AnimationHint.originalBodyOverflow = document.body.style.overflow;
      AnimationHint.originalDocumentOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    }

    AnimationHint.scrollLockCount += 1;
    this.hasScrollLock = true;
  }

  private releaseScrollLock(): void {
    if (!this.hasScrollLock) return;

    AnimationHint.scrollLockCount -= 1;
    this.hasScrollLock = false;

    if (AnimationHint.scrollLockCount === 0) {
      document.body.style.overflow = AnimationHint.originalBodyOverflow;
      document.documentElement.style.overflow = AnimationHint.originalDocumentOverflow;
    }
  }

  private scheduleClose(): void {
    this.clearCloseTimer();
    this.closeTimer = setTimeout(() => this.close(), POINTER_CLOSE_DELAY_MS);
  }

  private clearCloseTimer(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = undefined;
    }
  }

  private updatePosition(): void {
    const hostElement = this.host.nativeElement as HTMLElement;
    const marker = hostElement.querySelector('.hint-dot') as HTMLElement | null;
    if (!marker) return;

    const markerRect = marker.getBoundingClientRect();
    const dot = marker.querySelector('span') as HTMLElement | null;
    const dotRect = dot?.getBoundingClientRect() ?? markerRect;
    const panelElement = this.panel?.nativeElement;
    if (!panelElement) return;

    const width = panelElement.offsetWidth;
    const height = panelElement.offsetHeight;
    if (width === 0 || height === 0) return;
    const gap = PANEL_MARKER_GAP_PX;
    const horizontalRadius = dotRect.width / 2;
    const verticalRadius = dotRect.height / 2;
    const edge = VIEWPORT_EDGE_PADDING_PX;
    const centerX = dotRect.left + horizontalRadius;
    const centerY = dotRect.top + verticalRadius;
    const header = document.querySelector<HTMLElement>('header.topbar');
    const headerRect = header ? header.getBoundingClientRect() : null;
    const overlapsHeader = (position: { left: number; top: number }): boolean =>
      headerRect !== null &&
      position.left < headerRect.right &&
      position.left + width > headerRect.left &&
      position.top < headerRect.bottom &&
      position.top + height > headerRect.top;

    const candidates: Record<AnimationHintPlacement, { left: number; top: number }> = {
      top: {
        left: centerX - width / 2,
        top: centerY - height - verticalRadius - gap,
      },
      bottom: {
        left: centerX - width / 2,
        top: centerY + verticalRadius + gap,
      },
      left: {
        left: centerX - width - horizontalRadius - gap,
        top: centerY - height / 2,
      },
      right: {
        left: centerX + horizontalRadius + gap,
        top: centerY - height / 2,
      },
    };

    const fits = (positionName: AnimationHintPlacement): boolean => {
      const position = candidates[positionName];
      return (
        position.left >= edge &&
        position.top >= edge &&
        position.left + width <= window.innerWidth - edge &&
        position.top + height <= window.innerHeight - edge &&
        !overlapsHeader(position)
      );
    };

    const placementOrder: AnimationHintPlacement[] = [
      this.placement,
      ...(['top', 'bottom', 'left', 'right'] as AnimationHintPlacement[]).filter(
        (position) => position !== this.placement,
      ),
    ];

    const preferredPosition = candidates[this.placement];
    this.resolvedPlacement =
      placementOrder.find((position) => fits(position)) ??
      (overlapsHeader(preferredPosition) ? 'bottom' : this.placement);

    const position = candidates[this.resolvedPlacement];
    const left = Math.max(edge, Math.min(position.left, window.innerWidth - width - edge));
    const overlapsHeaderHorizontally =
      headerRect !== null && left < headerRect.right && left + width > headerRect.left;
    const minTop = overlapsHeaderHorizontally ? Math.max(edge, headerRect.bottom + edge) : edge;
    const top = Math.max(minTop, Math.min(position.top, window.innerHeight - height - edge));
    this.panelStyle = {
      left: `${left}px`,
      top: `${top}px`,
    };
    this.changeDetector.markForCheck();
  }
}
