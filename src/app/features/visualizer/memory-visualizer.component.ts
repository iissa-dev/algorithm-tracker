import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlgorithmEngineService } from '../../core/services/algorithm-engine.service';
import { MemorySnapshot } from '../../core/models/algorithm.model';

@Component({
  selector: 'app-memory-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex-1 flex flex-col justify-between gap-4 py-1" dir="rtl">

      <!-- Two-Column Memory Layout: Stack vs Heap -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">

        <!-- CALL STACK (LIFO) -->
        <div class="bg-[#111114] border border-white/15 rounded-2xl p-4 flex flex-col gap-3">
          <div class="flex items-center justify-between pb-2.5 border-b border-white/10">
            <span class="text-xs sm:text-sm font-bold text-white flex items-center gap-2 font-arabic">
              <span>📚</span>
              <span>Call Stack (المتغيرات والاستدعاءات)</span>
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-[#6141ac]/20 border border-[#6141ac]/45 text-[#c4b5fd] text-[10px] font-mono font-bold" dir="ltr">
              LIFO &bull; {{ memory().stack.length }} {{ memory().stack.length === 1 ? 'Frame' : 'Frames' }}
            </span>
          </div>

          <div class="space-y-2.5 h-[240px] sm:h-[260px] overflow-y-auto pl-1">
            @for (frame of memory().stack; track $index) {
              <div
                class="p-3 rounded-xl bg-[#09090b] border transition-all duration-200 space-y-2"
                [class.border-[#6141ac]]="frame.isActive"
                [class.shadow-[0_0_16px_rgba(97,65,172,0.22)]]="frame.isActive"
                [class.border-white/10]="!frame.isActive"
                [class.opacity-75]="!frame.isActive">

                <div class="flex items-center justify-between gap-2 font-mono text-xs" dir="ltr">
                  <span class="font-bold text-white truncate">{{ frame.fnName }}</span>
                  @if (frame.isActive) {
                    <span class="px-2 py-0.5 rounded-full bg-[#6141ac] text-white text-[10px] font-bold shrink-0">
                      Active
                    </span>
                  } @else {
                    <span class="text-[10px] text-zinc-500 shrink-0">Paused</span>
                  }
                </div>

                <div class="flex flex-wrap gap-1.5 font-mono text-[11px]" dir="ltr">
                  @for (v of frame.vars; track v.name) {
                    <span class="px-2.5 py-1 rounded-lg bg-[#19191c] border border-white/10 text-zinc-200">
                      {{ v.name }}
                      @if (v.isPointer) {
                        <span class="text-emerald-400 font-bold"> &rarr; {{ v.value }}</span>
                      } @else {
                        <span> = <strong class="text-white">{{ v.value }}</strong></span>
                      }
                    </span>
                  }
                </div>
              </div>
            }
          </div>
        </div>

        <!-- HEAP MEMORY -->
        <div class="bg-[#111114] border border-white/15 rounded-2xl p-4 flex flex-col gap-3">
          <div class="flex items-center justify-between pb-2.5 border-b border-white/10">
            <span class="text-xs sm:text-sm font-bold text-white flex items-center gap-2 font-arabic">
              <span>🗄️</span>
              <span>Heap Memory (المصفوفات المحجوزة)</span>
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 text-[10px] font-mono font-bold" dir="ltr">
              {{ currentAlgorithm().metadata.spaceComplexity }} Space
            </span>
          </div>

          @if (memory().heap.length === 0) {
            <div class="h-[240px] sm:h-[260px] flex flex-col items-center justify-center p-6 rounded-xl bg-[#09090b] border border-dashed border-white/15 text-center space-y-1.5">
              <span class="text-lg">✨</span>
              <span class="text-xs font-bold text-white font-arabic">الـ Heap فارغ تماماً</span>
              <span class="text-[11px] text-zinc-400 font-arabic">
                هذه الخوارزمية لا تحجز أي مصفوفات أو كائنات ديناميكية في الـ Heap (O(1) Space).
              </span>
            </div>
          } @else {
            <div class="space-y-2.5 h-[240px] sm:h-[260px] overflow-y-auto pl-1">
              @for (block of memory().heap; track block.address) {
                <div
                  class="p-3 rounded-xl bg-[#09090b] border space-y-2 transition-all duration-200"
                  [class.border-amber-400/60]="block.isTemporary && !block.isFreed"
                  [class.border-white/15]="!block.isTemporary && !block.isFreed"
                  [class.border-rose-500/40]="block.isFreed"
                  [class.opacity-50]="block.isFreed">

                  <div class="flex items-center justify-between gap-2 font-mono text-xs" dir="ltr">
                    <span
                      class="font-bold"
                      [class.text-amber-300]="block.isTemporary && !block.isFreed"
                      [class.text-emerald-400]="!block.isTemporary && !block.isFreed"
                      [class.text-rose-400]="block.isFreed">
                      {{ block.address }} &bull; {{ block.label }}
                    </span>

                    @if (block.isFreed) {
                      <span class="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400 text-[10px]">Freed / GC</span>
                    } @else if (block.isTemporary) {
                      <span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px]">Temp Buffer</span>
                    } @else {
                      <span class="text-[10px] text-zinc-400">{{ block.values.length }} items</span>
                    }
                  </div>

                  <div class="flex flex-wrap gap-1.5 font-mono text-xs" dir="ltr">
                    @for (val of block.values; track $index) {
                      <div
                        class="min-w-8 px-2 py-1 rounded-lg bg-[#19191c] border text-center font-bold"
                        [class.border-amber-400/40]="block.isTemporary && !block.isFreed"
                        [class.border-white/15]="!block.isTemporary || block.isFreed"
                        [class.text-white]="val !== '_'"
                        [class.text-zinc-500]="val === '_'">
                        {{ val }}
                      </div>
                    }
                  </div>

                </div>
              }
            </div>
          }
        </div>

      </div>

      <!-- Educational Memory Note -->
      @if (memory().noteAr) {
        <div class="px-3.5 py-2 rounded-xl bg-[#19191c] border border-white/10 text-xs text-zinc-300 font-arabic flex items-center gap-2">
          <span class="text-[#c4b5fd]">💡</span>
          <span>{{ memory().noteAr }}</span>
        </div>
      }

    </div>
  `
})
export class MemoryVisualizerComponent {
  protected readonly engine = inject(AlgorithmEngineService);
  protected readonly currentStep = this.engine.currentStep;
  protected readonly currentAlgorithm = this.engine.currentAlgorithm;

  protected readonly memory = computed<MemorySnapshot>(() => {
    const step = this.currentStep();
    if (step?.memory) {
      return step.memory;
    }

    // Fallback snapshot if strategy doesn't supply a custom one
    const arr = step?.array ?? this.engine.currentArray();
    const vars = step?.variables;
    const stackVars = [
      { name: 'A', value: '0x1000', isPointer: true },
    ];
    if (vars?.i !== null && vars?.i !== undefined) {
      stackVars.push({ name: 'i', value: String(vars.i), isPointer: false });
    }
    if (vars?.j !== null && vars?.j !== undefined) {
      stackVars.push({ name: 'j', value: String(vars.j), isPointer: false });
    }
    if (vars?.key !== null && vars?.key !== undefined) {
      stackVars.push({ name: 'key', value: String(vars.key), isPointer: false });
    }

    return {
      stack: [
        {
          fnName: `${this.currentAlgorithm().metadata.nameEn}(A, n=${arr.length})`,
          isActive: true,
          vars: stackVars,
        },
      ],
      heap: [
        {
          address: '0x1000',
          label: 'int[] A',
          values: arr,
        },
      ],
      noteAr: 'المتغيرات المحلية والمؤشر A تُخزّن في Stack، بينما عناصر المصفوفة الفعلية تُخزّن في Heap.',
    };
  });
}
