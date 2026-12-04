import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlgorithmEngineService } from '../../core/services/algorithm-engine.service';
import { Chapter1SummaryComponent } from '../summary/chapter-1-summary.component';
import { Chapter2SummaryComponent } from '../summary/chapter-2-summary.component';
import { AlgorithmMetadata } from '../../core/models/algorithm.model';

@Component({
  selector: 'app-chapter-hub',
  standalone: true,
  imports: [CommonModule, Chapter1SummaryComponent, Chapter2SummaryComponent],
  template: `
    <div class="space-y-6 w-full pb-10">

      <!-- TAB 1: CHAPTER SUMMARY -->
      @if (engine.activeChapterTab() === 'summary') {
        @if (currentChapter().number === 1) {
          <app-chapter-1-summary></app-chapter-1-summary>
        } @else if (currentChapter().number === 2) {
          <app-chapter-2-summary></app-chapter-2-summary>
        } @else {
          <!-- Chapter 3 Summary Placeholder -->
          <div class="p-8 rounded-3xl bg-charcoal-850 border border-charcoal-border text-center space-y-4 max-w-3xl mx-auto">
            <span class="text-3xl">📐</span>
            <h3 class="text-xl font-bold text-white">Chapter 3: Growth of Functions</h3>
            <p class="text-sm text-silver-300 leading-relaxed font-sans">
              Sequential Search and asymptotic notations (&Theta;, O, &Omega;) are available in the interactive simulation tab!
            </p>
            <button
              (click)="engine.setChapterTab('algorithms')"
              class="px-5 py-2.5 rounded-xl bg-(--color-blue) text-white text-xs font-bold transition hover:brightness-110">
              Open Chapter 3 Algorithms ➔
            </button>
          </div>
        }
      }

      <!-- TAB 2: ALGORITHMS LIST FOR THIS CHAPTER -->
      @if (engine.activeChapterTab() === 'algorithms') {
        <div class="space-y-5">
          <div class="flex items-center justify-between">
            <h3 class="text-base sm:text-lg font-bold text-white font-mono flex items-center gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-[#6141ac] shadow-[0_0_8px_rgba(97,65,172,0.8)]"></span>
              <span>Algorithms in Chapter {{ currentChapter().number }}</span>
            </h3>
            <span class="text-xs text-silver-400 font-mono bg-[#19191c] px-3 py-1 rounded-full border border-white/10">
              {{ chapterAlgorithms().length }} Available
            </span>
          </div>

          @if (chapterAlgorithms().length === 0) {
            <div class="p-8 rounded-3xl bg-[#19191c] border border-white/10 text-center space-y-3">
              <span class="text-3xl">📖</span>
              <h4 class="text-base font-bold text-white">Theoretical Chapter &bull; فصل نظري ومفاهيمي</h4>
              <p class="text-xs text-silver-400 max-w-md mx-auto leading-relaxed">
                الفصل الأول مخصص للمفاهيم النظرية التأسيسية (تعريف الخوارزمية، دورة حل المشكلات، خوارزمية إقليدس، وتجربة تفوق الخوارزمية على عتاد أسرع بـ 100 مرة). يرجى الاطلاع على تبويب ملخص الفصل.
              </p>
              <button
                type="button"
                (click)="engine.setChapterTab('summary')"
                class="px-6 py-2.5 rounded-full bg-[#6141ac] hover:bg-[#704ec0] text-white text-xs font-semibold transition shadow-lg shadow-[#6141ac]/25 active:scale-95 cursor-pointer">
                قراءة ملخص الفصل الأول ➔
              </button>
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              @for (algo of chapterAlgorithms(); track algo.id) {
                <div
                  (click)="onSelectAlgorithm(algo)"
                  class="bg-[#19191c] border border-white/10 hover:border-[#6141ac]/70 rounded-2xl p-4 sm:p-5 transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:shadow-xl hover:shadow-[#6141ac]/15 relative overflow-hidden">
                  
                  <div>
                    <!-- Header badges -->
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <span
                        class="px-2.5 py-0.5 rounded-full bg-[#6141ac]/15 text-[#8667d4] border border-[#6141ac]/40 text-[11px] font-mono font-bold">
                        Ch. {{ algo.chapterNumber }}
                      </span>

                      @if (algo.videoUrl) {
                        <span
                          class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-mono flex items-center gap-1 font-arabic"
                          title="يتوفر فيديو شرح تفاعلي">
                          <span>📺</span>
                          <span>فيديو</span>
                        </span>
                      }
                    </div>

                    <!-- Titles -->
                    <div class="space-y-1 mb-3">
                      <h4 class="text-base sm:text-lg font-bold text-white group-hover:text-[#8667d4] transition-colors">
                        {{ algo.nameEn }}
                      </h4>
                      <span class="text-xs font-arabic font-semibold text-silver-400 block">{{ algo.nameAr }}</span>
                      <p class="text-xs text-silver-400 font-arabic leading-relaxed line-clamp-2 pt-1">
                        {{ algo.descriptionAr }}
                      </p>
                    </div>

                    <!-- Complexity Badges -->
                    <div class="grid grid-cols-3 gap-1.5 my-3 pt-3 border-t border-white/10 text-center font-mono text-[11px]">
                      <div class="p-1.5 rounded-lg bg-[#070709]/80 border border-white/10">
                        <span class="text-[9px] text-silver-500 block font-sans">Best</span>
                        <span class="font-bold text-emerald-400">{{ algo.timeComplexity.best }}</span>
                      </div>
                      <div class="p-1.5 rounded-lg bg-[#070709]/80 border border-white/10">
                        <span class="text-[9px] text-silver-500 block font-sans">Avg</span>
                        <span class="font-bold text-[#f4f5e8]">{{ algo.timeComplexity.average }}</span>
                      </div>
                      <div class="p-1.5 rounded-lg bg-[#070709]/80 border border-white/10">
                        <span class="text-[9px] text-silver-500 block font-sans">Worst</span>
                        <span class="font-bold text-rose-400">{{ algo.timeComplexity.worst }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Launch Visualizer Button -->
                  <button
                    type="button"
                    (click)="onSelectAlgorithm(algo)"
                    class="w-full py-2 rounded-full bg-[#6141ac] hover:bg-[#704ec0] text-white text-xs font-semibold transition shadow-md shadow-[#6141ac]/25 flex items-center justify-center gap-2 group-hover:scale-[1.01] active:scale-95 font-arabic mt-1 cursor-pointer">
                    <span>فتح المحاكي</span>
                    <span>➔</span>
                  </button>

                </div>
              }
            </div>
          }
        </div>
      }

    </div>
  `
})
export class ChapterHubComponent {
  protected readonly engine = inject(AlgorithmEngineService);
  protected readonly currentChapter = this.engine.currentChapterInfo;
  protected readonly chapterAlgorithms = this.engine.currentChapterAlgorithms;

  onSelectAlgorithm(algo: AlgorithmMetadata): void {
    if (algo.status === 'active') {
      this.engine.openVisualizer(algo.id);
    }
  }
}
