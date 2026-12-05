export type AnimationPreviewKind =
  | 'button-hover'
  | 'scroll-rotation'
  | 'arrow-wave'
  | 'header-scroll'
  | 'mobile-menu'
  | 'dessert-observer'
  | 'dessert-stagger';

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
      'В HTML используется обычная кнопка с классом shop-button. Свойство transition указывает браузеру плавно менять фон и цвет текста за 200 мс с функцией ease. При наведении курсора (:hover) или клавиатурном фокусе (:focus-visible) фон становится прозрачным, а текст — фиолетовым. Оба состояния описаны в CSS, поэтому JavaScript для этой анимации не нужен. Попробуйте навести курсор на кнопку или перейти к ней клавишей Tab.',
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
      'В JavaScript находит <header> через querySelector и подписывается на событие scroll. Когда страница прокручена ниже начала, classList.toggle добавляет класс is-scrolled, при возврате наверх класс снимается. CSS для этого класса закрепляет хедер у верхнего края, центрирует его и уменьшает ширину, отступы и скругление. Свойство transition плавно анимирует изменение ширины, отступов и формы. В демо состояние можно переключить кнопкой.',
    preview: 'header-scroll',
    code: {
      html: '<header class="topbar">Bakery</header>',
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
      js: `const topbar = document.querySelector('.topbar');

window.addEventListener('scroll', () => {
  topbar.classList.toggle('is-scrolled', window.scrollY > 0);
}, { passive: true });`,
    },
  },
  {
    slug: 'mobile-menu',
    title: 'Выезжающее мобильное меню',
    category: 'Интерактивность',
    description:
      'Мобильное меню реализовано на ванильном JavaScript: при открытии панель и область затемнения получают класс is-open, а при закрытии этот класс снимается. CSS переводит панель за правый край через transform: translateX и плавно возвращает её в видимую область с помощью transition. При открытии JavaScript блокирует прокрутку страницы и даёт фокус кнопке закрытия. Панель можно закрыть по кнопке «×», клику на затемнённую область или клавише Escape.',
    preview: 'mobile-menu',
    code: {
      html: `<button class="menu-toggle" type="button" aria-expanded="false">
  Menu
</button>
<div class="menu-backdrop" aria-hidden="true"></div>
<nav class="mobile-menu" aria-label="Mobile navigation">
  <button class="close-menu" type="button" aria-label="Close menu">&times;</button>
  <a href="#home">Home</a>
  <a href="#work">Our work</a>
</nav>`,
      css: `.mobile-menu {
  position: fixed;
  inset: 0 0 0 auto;
  width: min(50vw, 22rem);
  transform: translateX(120%);
  transition: transform 500ms ease;
}

.mobile-menu.is-open {
  transform: translateX(0);
}

.menu-backdrop {
  position: fixed;
  inset: 0;
  opacity: 0;
  pointer-events: none;
}

.menu-backdrop.is-open {
  opacity: 1;
  pointer-events: auto;
}`,
      js: `const menu = document.querySelector('.mobile-menu');
const toggleButton = document.querySelector('.menu-toggle');
const closeButton = document.querySelector('.close-menu');
const backdrop = document.querySelector('.menu-backdrop');

function openMenu() {
  menu.classList.add('is-open');
  backdrop.classList.add('is-open');
  toggleButton.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
  closeButton.focus();
}

function closeMenu() {
  menu.classList.remove('is-open');
  backdrop.classList.remove('is-open');
  toggleButton.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
  toggleButton.focus();
}

toggleButton.addEventListener('click', openMenu);
closeButton.addEventListener('click', closeMenu);
backdrop.addEventListener('click', closeMenu);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});`,
    },
  },
  {
    slug: 'intersection-observer',
    title: 'Запуск анимации при появлении в области экрана',
    category: 'Прокрутка',
    description:
      'IntersectionObserver следит за секцией и сообщает, когда она появляется в области прокрутки. Когда пересекается не менее 15% секции, JavaScript добавляет класс is-visible, а CSS плавно показывает содержимое. В демо нажмите кнопку, чтобы прокрутить внутреннюю область и вызвать наблюдатель.',
    preview: 'dessert-observer',
    code: {
      html: `<div class="scroll-demo">
  <div class="scroll-demo__spacer">Прокрутите к секции</div>
  <section class="dessert-section">Десерты появились</section>
</div>`,
      css: `.dessert-section {
  opacity: 0;
  transform: translateY(1rem);
  transition: opacity 500ms ease, transform 500ms ease;
}

.dessert-section.is-visible {
  opacity: 1;
  transform: translateY(0);
}`,
      js: `const viewport = document.querySelector('.scroll-demo');
const section = document.querySelector('.dessert-section');

const observer = new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('is-visible');
  observer.unobserve(entry.target);
}, { root: viewport, threshold: 0.15 });

observer.observe(section);`,
    },
  },
  {
    slug: 'dessert-stagger',
    title: 'Постепенное появление десертов',
    category: 'CSS-анимация',
    description:
      'После появления секции карточки показываются одна за другой. CSS задаёт каждой карточке свою задержку через nth-child, поэтому не нужен отдельный JavaScript-таймер для каждой. Класс is-visible запускает переход, а кнопка в демо позволяет повторить последовательность.',
    preview: 'dessert-stagger',
    code: {
      html: `<ol class="timeline">
  <li class="dessert-card">Торт</li>
  <li class="dessert-card">Пирожное</li>
  <li class="dessert-card">Пончик</li>
</ol>`,
      css: `.dessert-card {
  opacity: 0;
  transform: translateY(0.65rem) scale(0.94);
  transition: opacity 650ms ease, transform 650ms ease;
}

.timeline.is-visible .dessert-card {
  opacity: 1;
  transform: none;
}

.dessert-card:nth-child(2) {
  transition-delay: 180ms;
}

.dessert-card:nth-child(3) {
  transition-delay: 360ms;
}`,
      js: `const timeline = document.querySelector('.timeline');

const observer = new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  timeline.classList.add('is-visible');
  observer.unobserve(entry.target);
}, { threshold: 0.15 });

observer.observe(timeline);`,
    },
  },
];

export function getAnimationBySlug(slug: string): AnimationExample | undefined {
  return ANIMATIONS.find((animation) => animation.slug === slug);
}
