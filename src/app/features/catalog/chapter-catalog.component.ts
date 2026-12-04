import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlgorithmEngineService } from '../../core/services/algorithm-engine.service';

@Component({
  selector: 'app-chapter-catalog',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    @keyframes chapterEnter {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-chapter-enter {
      animation: chapterEnter 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
  `],
  template: `
    <section
      (touchstart)="onTouchStart($event)"
      (touchend)="onTouchEnd($event)"
      class="relative w-full h-full overflow-hidden bg-[#070709] flex items-center justify-center px-3.5 sm:px-6 lg:px-8 py-3 sm:py-0">

      <!-- Subtle Tailwind Bottom Neon Glow (#210d41 + #6141ac, clipped so it never adds bottom scroll space) -->
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          class="absolute -bottom-36 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl h-72 sm:h-80 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(97,65,172,0.22)_0%,_rgba(33,13,65,0.48)_45%,_transparent_75%)] blur-3xl">
        </div>
        <div
          class="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 max-w-5xl h-px bg-gradient-to-r from-transparent via-[#6141ac]/45 to-transparent">
        </div>
      </div>

      <!-- Main Stage Grid: Left Vertical Progress Rail + Center Chapter Showcase -->
      <div class="relative z-10 w-full max-w-7xl mx-auto flex items-center gap-3.5 sm:gap-12 lg:gap-16 my-auto">

        <!-- LEFT VERTICAL PROGRESS RAIL -->
        <div class="flex flex-col items-center gap-2 sm:gap-3 shrink-0">
          <div
            class="relative w-6 sm:w-7 h-44 sm:h-72 flex justify-center cursor-pointer"
            role="tablist"
            aria-label="Chapter progress">
            <!-- Visual Rail Track -->
            <div class="relative w-1 sm:w-1.5 h-full rounded-full bg-[#19191c] border border-white/10 overflow-hidden pointer-events-none">
              <!-- Animated Active Neon Thumb -->
              <div
                class="absolute left-0 w-full rounded-full bg-[#6141ac] shadow-[0_0_12px_rgba(97,65,172,0.65)] transition-all duration-300 ease-out"
                [style.height.%]="thumbHeightPercent()"
                [style.top.%]="thumbTopPercent()">
              </div>
            </div>

            <!-- Clickable Invisible Segments (wider touch target) -->
            <div class="absolute inset-0 flex flex-col">
              @for (ch of chapters; track ch.number; let i = $index) {
                <button
                  type="button"
                  (click)="goToChapter(i)"
                  class="flex-1 w-full cursor-pointer focus:outline-none"
                  [attr.aria-label]="'Go to Chapter ' + ch.number"
                  [title]="'Chapter ' + ch.number + ': ' + ch.titleEn">
                </button>
              }
            </div>
          </div>

          <!-- Compact Chapter Index Counter -->
          <span class="font-mono text-[11px] text-silver-500 tracking-wider select-none">
            0{{ activeIndex() + 1 }} / 0{{ chapters.length }}
          </span>
        </div>

        <!-- CENTER STAGE WRAPPER (Static Watermark + Animated Chapter Content) -->
        <div class="relative flex-1 min-w-0">

          <!-- Static Background Watermark (stays fixed on screen) -->
          <div
            aria-hidden="true"
            class="pointer-events-none select-none absolute -top-6 sm:-top-16 -left-1 sm:-left-10 font-serif font-bold text-[3.25rem] sm:text-[7.5rem] lg:text-[9.5rem] leading-none text-white/[0.035] tracking-tight whitespace-nowrap">
            Algorithm
          </div>

          <!-- CENTER CHAPTER CONTENT (Animates smoothly on scroll switch) -->
          @for (chapter of [currentChapter()]; track chapter.number) {
            <div class="relative z-10 py-1 sm:py-4 animate-chapter-enter">

              <div class="space-y-2.5 sm:space-y-6">

              <!-- Chapter Number & Highlighted Title -->
              <div class="space-y-1.5 sm:space-y-2.5">
                <div class="flex items-center gap-3">
                  <h1 class="text-lg sm:text-3xl font-medium text-white tracking-tight">
                    Chapter {{ chapter.number }}
                  </h1>
                  <span class="text-xs font-arabic text-silver-500 hidden sm:inline">
                    ({{ chapter.titleAr }})
                  </span>
                </div>

                <div>
                  <h2 class="inline-block border border-[#6141ac] bg-[#6141ac]/10 px-2.5 py-0.5 sm:px-3 sm:py-1 text-base sm:text-2xl lg:text-[1.75rem] font-semibold text-white tracking-tight leading-snug">
                    {{ chapter.titleEn }}
                  </h2>
                </div>
              </div>

              <!-- Chapter Description -->
              <p class="text-xs sm:text-base text-[#c9d2dc] max-w-4xl leading-relaxed font-normal">
                {{ chapter.descriptionEn }}
              </p>

              <!-- Key Topics Covered -->
              <div class="space-y-1.5 sm:space-y-2.5 pt-0.5 sm:pt-1">
                <span class="block text-[10px] sm:text-[11px] font-mono text-silver-500 tracking-wide">
                  Key Topics Covered:
                </span>
                <div class="flex flex-wrap gap-1.5 sm:gap-2">
                  @for (topic of chapter.topics; track topic) {
                    <span class="px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#19191c] border border-white/10 hover:border-[#6141ac]/50 text-[11px] sm:text-xs text-silver-200 transition-colors">
                      {{ topic }}
                    </span>
                  }
                </div>
              </div>

              <!-- Bottom Action Row: Hint + Summary / Labs Buttons -->
              <div class="pt-2 sm:pt-6 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">

                <!-- Subtle Tappable Prev / Next Chapter Controls -->
                <div class="flex items-center gap-2 text-[11px] font-mono text-silver-500">
                  <span class="inline-block w-1.5 h-1.5 rounded-full bg-[#6141ac] shrink-0"></span>
                  @if (activeIndex() > 0) {
                    <button
                      type="button"
                      (click)="goToChapter(activeIndex() - 1)"
                      class="inline-flex items-center gap-1 px-2 py-1 rounded-md hover:bg-white/5 hover:text-silver-200 transition-colors cursor-pointer active:scale-95">
                      <span>&uarr; Ch {{ activeIndex() }}</span>
                    </button>
                  }
                  @if (activeIndex() > 0 && activeIndex() < chapters.length - 1) {
                    <span class="text-white/15">|</span>
                  }
                  @if (activeIndex() < chapters.length - 1) {
                    <button
                      type="button"
                      (click)="goToChapter(activeIndex() + 1)"
                      class="inline-flex items-center gap-1 px-2 py-1 rounded-md hover:bg-white/5 hover:text-silver-200 transition-colors cursor-pointer active:scale-95">
                      <span>&darr; Ch {{ activeIndex() + 2 }}</span>
                    </button>
                  }
                </div>

                <!-- Summary & Labs Buttons -->
                <div class="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    (click)="openChapter(chapter.number, 'summary')"
                    class="px-5 sm:px-7 py-2 sm:py-2.5 rounded-full bg-[#f4f5e8] hover:bg-white text-[#19191c] text-xs sm:text-sm font-semibold shadow-md transition-all duration-200 active:scale-95 cursor-pointer">
                    Summary
                  </button>

                  <button
                    type="button"
                    (click)="openChapter(chapter.number, 'algorithms')"
                    class="px-6 sm:px-8 py-2 sm:py-2.5 rounded-full bg-[#6141ac] hover:bg-[#704ec0] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-[#6141ac]/25 transition-all duration-200 active:scale-95 cursor-pointer">
                    Labs
                  </button>
                </div>

              </div>

              </div>
            </div>
          }

        </div>

      </div>

    </section>
  `
})
export class ChapterCatalogComponent {
  protected readonly engine = inject(AlgorithmEngineService);
  readonly chapters = this.engine.chapters;

  readonly activeIndex = signal<number>(0);

  protected readonly currentChapter = computed(() => {
    return this.chapters[this.activeIndex()] ?? this.chapters[0];
  });

  protected readonly thumbHeightPercent = computed(() => {
    return 100 / this.chapters.length;
  });

  protected readonly thumbTopPercent = computed(() => {
    return (this.activeIndex() / this.chapters.length) * 100;
  });

  private lastScrollTime = 0;
  private touchStartY = 0;

  @HostListener('wheel', ['$event'])
  onWheel(event: WheelEvent): void {
    event.preventDefault();
    const now = Date.now();
    if (now - this.lastScrollTime < 450) return;

    if (Math.abs(event.deltaY) < 15) return;

    if (event.deltaY > 0) {
      this.nextChapter();
    } else {
      this.prevChapter();
    }
    this.lastScrollTime = now;
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'PageDown') {
      event.preventDefault();
      this.nextChapter();
    } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
      event.preventDefault();
      this.prevChapter();
    }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartY = event.touches[0]?.clientY ?? 0;
  }

  onTouchEnd(event: TouchEvent): void {
    const touchEndY = event.changedTouches[0]?.clientY ?? this.touchStartY;
    const diff = this.touchStartY - touchEndY;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        this.nextChapter();
      } else {
        this.prevChapter();
      }
    }
  }

  goToChapter(index: number): void {
    const clamped = Math.max(0, Math.min(index, this.chapters.length - 1));
    this.activeIndex.set(clamped);
  }

  nextChapter(): void {
    this.activeIndex.update(i => Math.min(i + 1, this.chapters.length - 1));
  }

  prevChapter(): void {
    this.activeIndex.update(i => Math.max(i - 1, 0));
  }

  openChapter(chapterNumber: number, tab: 'summary' | 'algorithms'): void {
    this.engine.openChapterHub(chapterNumber, tab);
  }
}
