import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MermaidRendererComponent } from '../../shared/components/mermaid-renderer.component';
import { AlgorithmEngineService } from '../../core/services/algorithm-engine.service';

interface SummaryTopic {
  id: string;
  num: string;
  title: string;
  slides: string;
}

@Component({
  selector: 'app-chapter-2-summary',
  standalone: true,
  imports: [CommonModule, MermaidRendererComponent],
  template: `
    <div class="w-full flex flex-col lg:flex-row gap-5 items-start font-sans pb-8">

      <!-- LEFT STICKY SIDEBAR: Topic Selector -->
      <aside class="w-full lg:w-72 shrink-0 bg-[#111114] border border-white/15 rounded-2xl p-4 sm:p-5 space-y-4 lg:sticky lg:top-20">
        <div class="space-y-2">
          <span class="inline-block px-3 py-1 rounded-full bg-[#6141ac]/20 border border-[#6141ac]/45 text-[#c4b5fd] text-[11px] font-mono font-bold">
            Chapter 2 &bull; Slides 1–71
          </span>
          <h1 class="text-base sm:text-lg font-bold text-white leading-snug">
            Theoretical Topics &amp; Algorithm Analysis
          </h1>
        </div>

        <nav class="space-y-1.5 pt-3 border-t border-white/10" aria-label="Chapter 2 Topics">
          @for (t of topics; track t.id; let i = $index) {
            <button
              type="button"
              (click)="activeTopic.set(i)"
              [class.bg-[#19191c]]="activeTopic() === i"
              [class.border-[#6141ac]/70]="activeTopic() === i"
              [class.text-white]="activeTopic() === i"
              [class.border-transparent]="activeTopic() !== i"
              [class.text-zinc-400]="activeTopic() !== i"
              class="w-full text-left px-3 py-2.5 rounded-xl border hover:bg-white/5 hover:text-white transition-all flex items-center justify-between gap-2 text-xs sm:text-[13px] font-semibold cursor-pointer">
              <span class="truncate">{{ t.num }}. {{ t.title }}</span>
              <span class="px-2 py-0.5 rounded-full bg-[#070709] border border-white/10 text-[10px] font-mono text-zinc-400 shrink-0">
                {{ t.slides }}
              </span>
            </button>
          }
        </nav>
      </aside>

      <!-- RIGHT FULL-WIDTH READER: Active Topic Only -->
      <section class="flex-1 min-w-0 w-full bg-[#111114] border border-white/15 rounded-2xl p-5 sm:p-7 space-y-6">

        <!-- Topic Header -->
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 rounded-lg bg-white text-[#09090b] font-mono font-extrabold text-xs">
              {{ topics[activeTopic()].num }}
            </span>
            <h2 class="text-lg sm:text-2xl font-bold text-white">
              {{ topics[activeTopic()].title }}
            </h2>
          </div>
          <span class="px-3 py-1 rounded-full bg-[#09090b] border border-white/20 text-zinc-200 text-xs font-mono">
            📑 {{ topics[activeTopic()].slides }}
          </span>
        </div>

        <!-- ACTIVE TOPIC BODY -->
        @switch (activeTopic()) {

          <!-- TOPIC 0: SORTING PROBLEM -->
          @case (0) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-3 text-sm text-zinc-200 leading-relaxed">
                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-1.5">
                  <span class="text-[11px] font-mono font-bold uppercase text-[#c4b5fd] block">Input &amp; Output (Slide 3)</span>
                  <p><strong class="text-white">Input:</strong> A sequence of <code class="text-white font-mono">n</code> numbers <code class="text-white font-mono">&lt;a₁, a₂, ..., aₙ&gt;</code>.</p>
                  <p><strong class="text-white">Output:</strong> A permutation (reordering) <code class="text-white font-mono">&lt;a'₁, a'₂, ..., a'ₙ&gt;</code> such that <code class="text-emerald-400 font-mono">a'₁ &le; a'₂ &le; ... &le; a'ₙ</code>.</p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="font-bold text-white font-mono block">Keys &amp; Satellite Data (Slide 4)</span>
                    <p class="text-zinc-300">Numbers being sorted are <strong class="text-white">keys</strong>; associated records are <strong class="text-white">satellite data</strong>.</p>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="font-bold text-white font-mono block">In-Place Sorting (Slide 8)</span>
                    <p class="text-zinc-300">Sorts within the array with at most a constant <strong class="text-emerald-400">O(1)</strong> extra memory.</p>
                  </div>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramSortingProblem"
                  maxWidth="460px"
                  title="The Sorting Problem (Slides 3–8)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 1: ANALYSIS FRAMEWORK -->
          @case (1) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-4 text-sm text-zinc-200 leading-relaxed">
                <p>
                  Analyzing an algorithm means predicting the <strong class="text-white">computational resources</strong> (running time &amp; memory) it requires, independent of specific hardware or compilers (Slide 45).
                </p>

                <div class="space-y-2.5 text-xs">
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 flex items-center justify-between gap-2">
                    <strong class="text-white font-mono">1. Input Size (n)</strong>
                    <span class="text-zinc-300">Number of items in the input array (Slide 48)</span>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 flex items-center justify-between gap-2">
                    <strong class="text-white font-mono">2. Running Time T(n)</strong>
                    <span class="text-zinc-300">Number of primitive operations executed (Slide 48)</span>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-[#6141ac]/50 flex items-center justify-between gap-2">
                    <strong class="text-[#c4b5fd] font-mono">3. Machine Independence</strong>
                    <span class="text-zinc-200">Uses the theoretical RAM Model (Slides 46–47)</span>
                  </div>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramAnalysisFramework"
                  maxWidth="420px"
                  title="Analysis Framework (Slides 45–56)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 2: RAM MODEL -->
          @case (2) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-3 text-xs leading-relaxed">
                <p class="text-sm text-zinc-200">
                  The <strong class="text-white">Random-Access Machine (RAM)</strong> is a generic one-processor model used to analyze algorithms fairly without hardware bias (Slides 46–47):
                </p>

                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                  <strong class="text-white font-mono block">1. Sequential Execution (Slide 46)</strong>
                  <p class="text-zinc-300">Instructions execute strictly one after another with <strong class="text-white">no concurrent operations</strong>.</p>
                </div>

                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                  <strong class="text-white font-mono block">2. Primitive Operations Take O(1) (Slide 47)</strong>
                  <p class="text-zinc-300">Arithmetic (<code class="text-white">+ - * / %</code>), comparisons (<code class="text-white">&lt; &gt; ==</code>), data movement, and control flow each take constant time.</p>
                </div>

                <div class="p-4 rounded-xl bg-[#09090b] border border-[#6141ac]/50 space-y-1">
                  <strong class="text-[#c4b5fd] font-mono block">3. Uniform Memory Access (Slide 47)</strong>
                  <p class="text-zinc-300">Reading/writing any memory cell <code class="text-white">A[i]</code> takes constant <strong class="text-emerald-400">O(1)</strong> time; word size is bounded by <code class="text-white">c · lg n</code> bits.</p>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramRamModel"
                  maxWidth="440px"
                  title="RAM Model Architecture (Slides 46–47)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 3: COST & 3 CASES -->
          @case (3) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-3 text-xs leading-relaxed">
                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-1.5">
                  <span class="font-bold text-[#c4b5fd] font-mono block">Cost Formula (Slides 48–52):</span>
                  <p class="text-white font-mono text-sm">T(n) = &Sigma; (cost_i &times; times_i)</p>
                  <p class="text-zinc-300">Total running time equals the sum of each line's constant cost multiplied by how many times it runs.</p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="font-bold text-emerald-400 font-mono block">Best Case (S53)</span>
                    <p class="text-zinc-300">Minimum steps (e.g., already sorted &rarr; <strong class="text-white">O(n)</strong>).</p>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="font-bold text-amber-300 font-mono block">Average Case (S54)</span>
                    <p class="text-zinc-300">Expected time over random inputs (<strong class="text-white">O(n²)</strong>).</p>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-[#6141ac]/60 space-y-1">
                    <span class="font-bold text-rose-400 font-mono block">Worst Case (S55)</span>
                    <p class="text-zinc-200">Upper-bound guarantee! Primary engineering metric (<strong class="text-white">O(n²)</strong>).</p>
                  </div>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramAnalysisCases"
                  maxWidth="460px"
                  title="Best / Average / Worst Cases (Slides 53–55)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 4: ORDER OF GROWTH -->
          @case (4) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-4 text-sm text-zinc-200 leading-relaxed">
                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-2">
                  <span class="font-bold text-[#c4b5fd] font-mono text-xs block">Simplifying T(n) (Slide 56):</span>
                  <p>For large inputs (<code class="text-white font-mono">n &rarr; &infin;</code>), only the <strong class="text-white">highest-order term</strong> matters:</p>
                  <ul class="list-disc list-inside text-xs text-zinc-300 space-y-1">
                    <li>Drop all lower-order terms (e.g., <code class="text-white">bn + c</code>).</li>
                    <li>Ignore leading constant factors (e.g., <code class="text-white">a</code> in <code class="text-white">an²</code>).</li>
                    <li>Result: <code class="text-emerald-400 font-mono">an² + bn + c &rArr; &Theta;(n²)</code></li>
                  </ul>
                </div>

                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 text-xs font-mono space-y-1.5">
                  <span class="text-white font-bold block">Common Growth Hierarchy:</span>
                  <p class="text-zinc-300">O(1) &lt; O(log n) &lt; O(n) &lt; <span class="text-[#c4b5fd] font-bold">O(n log n)</span> &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ)</p>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramOrderOfGrowth"
                  maxWidth="420px"
                  title="Order of Growth Hierarchy (Slide 56)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 5: DESIGN PARADIGMS -->
          @case (5) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-3 text-xs leading-relaxed">
                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-1.5">
                  <span class="font-bold text-white font-mono block">1. Incremental Approach (Slide 57)</span>
                  <p class="text-zinc-300 text-sm">
                    Builds the solution one element at a time, inserting each new item into the already sorted prefix (e.g., <strong class="text-white">Insertion Sort</strong>).
                  </p>
                </div>

                <div class="p-4 rounded-xl bg-[#09090b] border border-[#6141ac]/50 space-y-2">
                  <span class="font-bold text-[#c4b5fd] font-mono block">2. Divide-and-Conquer (Slide 59)</span>
                  <ul class="space-y-1 text-zinc-200 text-sm">
                    <li><strong class="text-white">Divide:</strong> Split the problem into smaller subproblems.</li>
                    <li><strong class="text-white">Conquer:</strong> Solve subproblems recursively until base case.</li>
                    <li><strong class="text-white">Combine:</strong> Merge subproblem solutions (e.g., <strong class="text-white">Merge Sort</strong>).</li>
                  </ul>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramParadigms"
                  maxWidth="460px"
                  title="Incremental vs Divide & Conquer (Slides 57–59)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 6: RECURRENCE TREES -->
          @case (6) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-3 text-xs leading-relaxed">
                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-1.5">
                  <span class="font-bold text-[#c4b5fd] font-mono block">Recurrence Relation (Slides 66–71):</span>
                  <p class="text-white font-mono text-sm">T(n) = 2T(n/2) + &Theta;(n)</p>
                  <p class="text-zinc-300">Describes recursive running time by summing subproblem costs and combine cost <code class="text-white">f(n)</code>.</p>
                </div>

                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-1.5">
                  <span class="font-bold text-white font-mono block">Tree Summation Result (Slide 71):</span>
                  <p class="text-zinc-300">Each of the <code class="text-white font-mono">lg(n) + 1</code> levels costs <code class="text-white font-mono">c · n</code>, giving a total time of <strong class="text-emerald-400 font-mono">&Theta;(n lg n)</strong>.</p>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramRecurrenceTree"
                  maxWidth="440px"
                  title="Recursion Tree Model (Slides 67–71)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

        }

        <!-- Prev / Next Topic Navigation Footer -->
        <div class="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          <button
            type="button"
            [disabled]="activeTopic() === 0"
            (click)="activeTopic.set(activeTopic() - 1)"
            class="px-4 py-2 rounded-full bg-[#19191c] border border-white/15 text-xs font-semibold text-white disabled:opacity-35 disabled:cursor-not-allowed hover:bg-white/10 transition cursor-pointer">
            &larr; Previous
          </button>

          <span class="text-xs font-mono text-zinc-400">
            Topic {{ activeTopic() + 1 }} of {{ topics.length }}
          </span>

          <button
            type="button"
            [disabled]="activeTopic() === topics.length - 1"
            (click)="activeTopic.set(activeTopic() + 1)"
            class="px-5 py-2 rounded-full bg-white text-[#09090b] text-xs font-semibold disabled:opacity-35 disabled:cursor-not-allowed hover:bg-zinc-200 transition cursor-pointer">
            Next &rarr;
          </button>
        </div>

      </section>
    </div>
  `
})
export class Chapter2SummaryComponent {
  protected readonly engine = inject(AlgorithmEngineService);
  readonly activeTopic = signal<number>(0);

  readonly topics: SummaryTopic[] = [
    { id: 'sort', num: '01', title: 'Sorting Problem', slides: 'Slides 3–4, 8' },
    { id: 'fw', num: '02', title: 'Analysis Framework', slides: 'Slides 45–46' },
    { id: 'ram', num: '03', title: 'RAM Model', slides: 'Slides 46–47' },
    { id: 'cases', num: '04', title: 'Cost & 3 Cases', slides: 'Slides 48–55' },
    { id: 'growth', num: '05', title: 'Order of Growth', slides: 'Slide 56' },
    { id: 'para', num: '06', title: 'Design Paradigms', slides: 'Slides 57–59' },
    { id: 'tree', num: '07', title: 'Recurrence Trees', slides: 'Slides 66–71' },
  ];

  readonly diagramSortingProblem = `flowchart TD
    A["Unsorted Input (Slide 3)<br/>[29, 10, 14, 37, 13]"] --> B["Sorting Algorithm<br/>(In-Place O(1) Space - Slide 8)"]
    B --> C["Sorted Permutation (Slide 3)<br/>[10, 13, 14, 29, 37]"]

    style A fill:#111114,stroke:#a1a1aa,color:#ffffff
    style B fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style C fill:#111114,stroke:#ffffff,color:#ffffff
  `;

  readonly diagramAnalysisFramework = `flowchart TD
    Prob["Real World Problem (S45)"] --> Model["RAM Model (S46–47)"]
    Model --> Cost["Cost T(n) = Sum(c · t) (S48–52)"]
    Cost --> Growth["Order of Growth (S56)"]
    Growth --> Class["O(n), O(n log n), O(n²)"]

    style Prob fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Model fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style Cost fill:#111114,stroke:#ffffff,color:#ffffff
    style Growth fill:#111114,stroke:#ffffff,color:#ffffff
    style Class fill:#111114,stroke:#a1a1aa,color:#ffffff
  `;

  readonly diagramRamModel = `flowchart TD
    CPU["Single CPU (S46)<br/>Sequential Execution"] --> ALU["ALU Primitive Ops (S47)<br/>+, -, *, <, = take O(1)"]
    CPU --> MEM["Uniform Memory (S47)<br/>A[i] access takes O(1)"]

    style CPU fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style ALU fill:#111114,stroke:#ffffff,color:#ffffff
    style MEM fill:#111114,stroke:#ffffff,color:#ffffff
  `;

  readonly diagramAnalysisCases = `flowchart TD
    Best["Best Case (S53)<br/>Lower Bound"] --> Avg["Average Case (S54)<br/>Expected Value"]
    Avg --> Worst["Worst Case (S55)<br/>Upper Bound Guarantee"]

    style Best fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Avg fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Worst fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
  `;

  readonly diagramOrderOfGrowth = `flowchart TD
    O1["O(1) Constant"] --> Ologn["O(log n) Logarithmic"]
    Ologn --> On["O(n) Linear"]
    On --> Onlogn["O(n log n) Linearithmic"]
    Onlogn --> On2["O(n²) Quadratic"]
    On2 --> O2n["O(2ⁿ) Exponential"]

    style O1 fill:#111114,stroke:#ffffff,color:#ffffff
    style Ologn fill:#111114,stroke:#a1a1aa,color:#ffffff
    style On fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Onlogn fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style On2 fill:#111114,stroke:#a1a1aa,color:#ffffff
    style O2n fill:#111114,stroke:#ffffff,color:#ffffff
  `;

  readonly diagramParadigms = `flowchart TD
    Inc["1. Incremental (S57)<br/>Build one element at a time"]
    D["Divide (S59)"] --> C["Conquer (S59)"]
    C --> M["Combine (S59)"]

    style Inc fill:#111114,stroke:#a1a1aa,color:#ffffff
    style D fill:#19191c,stroke:#6141ac,color:#ffffff
    style C fill:#19191c,stroke:#6141ac,color:#ffffff
    style M fill:#111114,stroke:#ffffff,color:#ffffff
  `;

  readonly diagramRecurrenceTree = `flowchart TD
    Root["Level 0: f(n) (S68)"] --> Sub1["T(n/b)"]
    Root --> Sub2["T(n/b)"]
    Sub1 --> L1["Level 1: a·f(n/b) (S69)"]
    Sub2 --> L1
    L1 --> Leaves["Leaves: Θ(n^(log_b a)) (S70)"]

    style Root fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style Sub1 fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Sub2 fill:#111114,stroke:#a1a1aa,color:#ffffff
    style L1 fill:#111114,stroke:#ffffff,color:#ffffff
    style Leaves fill:#111114,stroke:#ffffff,color:#ffffff
  `;
}
