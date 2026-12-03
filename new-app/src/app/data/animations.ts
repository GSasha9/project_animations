export type AnimationPreviewKind =
  'button-hover' | 'scroll-rotation' | 'arrow-wave' | 'header-scroll' | 'mobile-menu';

export type AnimationCodeTab = 'html' | 'css' | 'js';

export interface AnimationExample {
  slug: string;
  title: string;
  category: string;
  description: string;
  preview: AnimationPreviewKind;
  code: Record<AnimationCodeTab, string>;
}

export const ANIMATIONS: AnimationExample[] = [
  {
    slug: 'button-hover',
    title: 'Плавная анимация кнопки',
    category: 'Интерактивность',
    description:
      'Кнопка плавно меняет цвет фона и текста при наведении. Наведите курсор или перейдите к ней клавишей Tab.',
    preview: 'button-hover',
    code: {
      html: '<button class="shop-button" type="button">Shop now</button>',
      css: `.shop-button {
  padding: 0.75rem 1rem;
  border: 1px solid #973499;
  border-radius: 0.6rem;
  background: #973499;
  color: white;
  transition: background-color 200ms ease, color 200ms ease;
}

.shop-button:hover,
.shop-button:focus-visible {
  background: transparent;
  color: #973499;
}`,
      js: `// The hover and keyboard-focus states are handled by CSS.
// No JavaScript is needed for this interaction.`,
    },
  },
  {
    slug: 'scroll-rotation',
    title: 'Поворот при прокрутке',
    category: 'Прокрутка',
    description:
      'При прокрутке страницы изображение постепенно поворачивается. Сначала JavaScript находит изображение и подписывается на событие scroll. При каждой прокрутке вычисляется угол поворота на основе текущего положения страницы. Затем с помощью метода setProperty() новое значение записывается в пользовательское CSS-свойство --scroll-rotation. CSS использует это значение, чтобы повернуть изображение. Максимальный угол поворота ограничен 6 градусами. В демо используйте ползунок, чтобы управлять углом вручную.',
    preview: 'scroll-rotation',
    code: {
      html: '<img class="donut" src="donuts.png" alt="Donuts" />',
      css: `.donut {
  transform: rotate(var(--scroll-rotation, 0deg));
  transition: transform 120ms ease-out;
}`,
      js: `const donut = document.querySelector('.donut');

window.addEventListener('scroll', () => {
  const rotation = Math.min(window.scrollY * 0.04, 6);
  donut.style.setProperty('--scroll-rotation', \`\${rotation}deg\`);
});`,
    },
  },
  {
    slug: 'arrow-wave',
    title: 'Волна анимированных стрелок',
    category: 'CSS-анимация',
    description:
      'Стрелки поочерёдно двигаются вниз с небольшой задержкой. Нажмите «Повторить», чтобы запустить волну ещё раз.',
    preview: 'arrow-wave',
    code: {
      html: `<div class="scroll-cue" aria-hidden="true">
    <span><img src="images/arrow.png" alt="" /></span>
    <span><img src="images/arrow.png" alt="" /></span>
    <span><img src="images/arrow.png" alt="" /></span>
    <span><img src="images/arrow.png" alt="" /></span>
</div>`,
      css: `.scroll-cue span {
  animation: arrow-wave 1.2s ease-in-out infinite;
}

.scroll-cue span:nth-child(2) { animation-delay: 120ms; }
.scroll-cue span:nth-child(3) { animation-delay: 240ms; }
.scroll-cue span:nth-child(4) { animation-delay: 360ms; }

@keyframes arrow-wave {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(0.2rem); }
}`,
      js: `// CSS keyframes and staggered delays create the wave.
// The replay button restarts the animation in this preview.`,
    },
  },
  {
    slug: 'header-scroll',
    title: 'Компактный хедер при прокрутке',
    category: 'Прокрутка',
    description:
      'При прокрутке хедер закрепляется сверху и превращается в компактную панель. Переключите состояние демо.',
    preview: 'header-scroll',
    code: {
      html: '<header class="topbar" [class.is-scrolled]="isScrolled">Bakery</header>',
      css: `.topbar {
  padding: 1rem 2rem;
  border-radius: 0 0 2rem 2rem;
  transition: width 350ms ease, padding 350ms ease, border-radius 350ms ease;
}

.topbar.is-scrolled {
  position: fixed;
  top: 0.75rem;
  left: 50%;
  width: calc(100% - 10rem);
  border-radius: 999px;
  transform: translateX(-50%);
}`,
      js: `isScrolled = false;

@HostListener('window:scroll')
onWindowScroll(): void {
  this.isScrolled = window.scrollY > 0;
}`,
    },
  },
  {
    slug: 'mobile-menu',
    title: 'Выезжающее мобильное меню',
    category: 'Интерактивность',
    description:
      'На узких экранах меню плавно выезжает справа. В демо нажмите кнопку, чтобы открыть или закрыть панель.',
    preview: 'mobile-menu',
    code: {
      html: `<button type="button" (click)="isOpen = !isOpen">Menu</button>
<nav class="mobile-menu" [class.is-open]="isOpen">Navigation</nav>`,
      css: `.mobile-menu {
  position: fixed;
  inset: 0 0 0 auto;
  width: min(50vw, 22rem);
  transform: translateX(120%);
  transition: transform 500ms ease;
}

.mobile-menu.is-open {
  transform: translateX(0);
}`,
      js: `isOpen = false;

toggleMenu(): void {
  this.isOpen = !this.isOpen;
}`,
    },
  },
];

export function getAnimationBySlug(slug: string): AnimationExample | undefined {
  return ANIMATIONS.find((animation) => animation.slug === slug);
}
