import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AnimationPreviewComponent } from '../../components/animation-preview/animation-preview';
import { AnimationCodeTab, AnimationExample, getAnimationBySlug } from '../../data/animations';

type HighlightToken = { text: string; type: string };

const TOKEN_PATTERN =
  /<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[\w-]+|\b(?:const|let|var|function|return|if|else|new|class|this|true|false|null|undefined|import|from|export|public|private|void)\b|\b\d+(?:\.\d+)?\b|[A-Za-z_$][\w$-]*(?=\s*:)/g;

@Component({
  selector: 'app-animation-details',
  imports: [RouterLink, AnimationPreviewComponent],
  templateUrl: './animation-details.html',
  styleUrl: './animation-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimationDetailsComponent {
  private readonly route = inject(ActivatedRoute);

  readonly tabs: AnimationCodeTab[] = ['html', 'css', 'js'];
  animation = signal<AnimationExample | undefined>(undefined);
  activeTab = signal<AnimationCodeTab>('html');
  copyMessage = signal('');
  activeCode = computed(() => this.animation()?.code[this.activeTab()] ?? '');
  highlightedCode = computed(() => this.tokenizeCode(this.activeCode(), this.activeTab()));

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.animation.set(getAnimationBySlug(params.get('slug') ?? ''));
      this.activeTab.set('html');
      this.copyMessage.set('');
    });
  }

  private tokenizeCode(code: string, language: AnimationCodeTab): HighlightToken[] {
    const tokens: HighlightToken[] = [];
    let lastIndex = 0;

    for (const match of code.matchAll(TOKEN_PATTERN)) {
      const token = match[0];
      const index = match.index;
      if (index > lastIndex) {
        tokens.push({ text: code.slice(lastIndex, index), type: '' });
      }

      const type = this.getTokenType(token, language);
      tokens.push({ text: token, type });
      lastIndex = index + token.length;
    }

    if (lastIndex < code.length) {
      tokens.push({ text: code.slice(lastIndex), type: '' });
    }

    return tokens;
  }

  selectTab(tab: AnimationCodeTab): void {
    this.activeTab.set(tab);
    this.copyMessage.set('');
  }

  async copyActiveCode(): Promise<void> {
    if (!navigator.clipboard?.writeText) {
      this.copyMessage.set('Clipboard access is unavailable in this browser.');
      return;
    }

    try {
      await navigator.clipboard.writeText(this.activeCode());
      this.copyMessage.set('Copied to clipboard');
    } catch (error) {
      console.error('Unable to copy animation code.', error);
      this.copyMessage.set('Copy failed. Check clipboard permissions and try again.');
    }
  }

  private getTokenType(token: string, language: AnimationCodeTab): string {
    if (token.startsWith('<!--') || token.startsWith('/*') || token.startsWith('//')) {
      return 'comment';
    }
    if (/^["'`]/.test(token)) return 'string';
    if (language === 'html' && token.startsWith('<')) return 'tag';
    if (/^\d/.test(token)) return 'number';
    if (
      /^(const|let|var|function|return|if|else|new|class|this|true|false|null|undefined|import|from|export|public|private|void)$/.test(
        token,
      )
    ) {
      return 'keyword';
    }
    if (language === 'css' && /^[A-Za-z_$][\w$-]*$/.test(token)) return 'property';
    return '';
  }
}
