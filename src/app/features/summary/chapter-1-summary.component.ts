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
  selector: 'app-chapter-1-summary',
  standalone: true,
  imports: [CommonModule, MermaidRendererComponent],
  template: `
    <div class="w-full flex flex-col lg:flex-row gap-5 items-start font-sans pb-8">

      <!-- LEFT STICKY SIDEBAR: Topic Selector -->
      <aside class="w-full lg:w-72 shrink-0 bg-[#111114] border border-white/15 rounded-2xl p-4 sm:p-5 space-y-4 lg:sticky lg:top-20">
        <div class="space-y-2">
          <span class="inline-block px-3 py-1 rounded-full bg-[#6141ac]/20 border border-[#6141ac]/45 text-[#c4b5fd] text-[11px] font-mono font-bold">
            Chapter 1 &bull; Slides 1–34
          </span>
          <h1 class="text-base sm:text-lg font-bold text-white leading-snug">
            The Role of Algorithms in Computing
          </h1>
        </div>

        <nav class="space-y-1.5 pt-3 border-t border-white/10" aria-label="Chapter 1 Topics">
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

        <!-- ACTIVE TOPIC BODY (2-Column Side-by-Side on Wide Screens) -->
        @switch (activeTopic()) {

          <!-- TOPIC 0: DEFINITION -->
          @case (0) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-4 text-sm text-zinc-200 leading-relaxed">
                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-2">
                  <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-[#c4b5fd] block">Informal Definition (Slide 3)</span>
                  <p class="text-white">
                    An <strong>algorithm</strong> is any well-defined computational procedure that takes some value, or set of values, as <strong>input</strong> and produces some value, or set of values, as <strong>output</strong>.
                  </p>
                  <p class="text-xs text-zinc-400">
                    In other words: A sequence of computational steps that transforms input into output.
                  </p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="font-bold text-white font-mono block">Computational Problem (Slide 4)</span>
                    <p class="text-zinc-300">Specifies in general terms the desired input/output relationship.</p>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="font-bold text-white font-mono block">Problem Instance (Slide 4)</span>
                    <p class="text-zinc-300">Specific input needed to compute a solution, satisfying all constraints.</p>
                  </div>
                </div>

                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-2.5 text-xs">
                  <span class="font-bold text-white font-mono block">4 Components of Any Algorithm (Slide 6):</span>
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
                    <div class="p-2 rounded-lg bg-[#18181b] border border-white/10">
                      <span class="text-white font-bold block">1. Name</span>
                      <span class="text-[10px] text-zinc-400">Identifier</span>
                    </div>
                    <div class="p-2 rounded-lg bg-[#18181b] border border-white/10">
                      <span class="text-white font-bold block">2. Input</span>
                      <span class="text-[10px] text-zinc-400">Input values</span>
                    </div>
                    <div class="p-2 rounded-lg bg-[#18181b] border border-white/10">
                      <span class="text-white font-bold block">3. Output</span>
                      <span class="text-[10px] text-zinc-400">Result values</span>
                    </div>
                    <div class="p-2 rounded-lg bg-[#18181b] border border-white/10">
                      <span class="text-white font-bold block">4. Steps</span>
                      <span class="text-[10px] text-zinc-400">Procedure</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramDefinition"
                  maxWidth="460px"
                  title="Input / Output Model (Slides 3–4)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 1: PROBLEM-SOLVING PROCESS -->
          @case (1) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-4 text-sm text-zinc-200 leading-relaxed">
                <p>
                  Slide 5 describes the complete engineering lifecycle from understanding a real-world problem to producing a runnable binary solution:
                </p>

                <div class="space-y-2.5 text-xs font-mono">
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 flex items-center justify-between">
                    <span class="font-bold text-white">1. Real-World Problem</span>
                    <span class="text-zinc-400 font-sans">Initial need</span>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 flex items-center justify-between">
                    <span class="font-bold text-white">2. Problem Specification</span>
                    <span class="text-zinc-400 font-sans">Analysis &rarr; Formal I/O bounds</span>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-[#6141ac]/50 flex items-center justify-between">
                    <span class="font-bold text-[#c4b5fd]">3. Algorithm Design</span>
                    <span class="text-zinc-300 font-sans">Design &rarr; Pseudocode steps</span>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 flex items-center justify-between">
                    <span class="font-bold text-white">4. Program Code</span>
                    <span class="text-zinc-400 font-sans">Implementation &rarr; C / C++ / Java / Python</span>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 flex items-center justify-between">
                    <span class="font-bold text-white">5. Executable Solution</span>
                    <span class="text-zinc-400 font-sans">Compilation &rarr; Binary</span>
                  </div>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramProcess"
                  maxWidth="400px"
                  title="5-Stage Lifecycle (Slide 5)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 2: CORRECTNESS & EFFICIENCY -->
          @case (2) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-6 space-y-3 text-xs leading-relaxed">
                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-2">
                  <span class="px-2.5 py-0.5 rounded bg-white/10 text-white font-mono font-bold inline-block">
                    1. CORRECTNESS (Slide 12)
                  </span>
                  <p class="text-zinc-200 text-sm">
                    An algorithm is <strong class="text-white">correct</strong> if, for every input instance, it <strong class="text-white">halts</strong> with the correct output.
                  </p>
                  <p class="text-zinc-400">
                    <strong class="text-white">Incorrect:</strong> May never halt (infinite loop) or output a wrong answer (e.g., dividing by 0.454 instead of multiplying on Slide 15).
                  </p>
                </div>

                <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-2">
                  <span class="px-2.5 py-0.5 rounded bg-[#6141ac]/20 text-[#c4b5fd] font-mono font-bold inline-block">
                    2. EFFICIENCY (Slide 12)
                  </span>
                  <p class="text-zinc-200 text-sm">
                    Must run as quickly as possible (<strong class="text-white">time</strong>) and use minimal memory (<strong class="text-white">space</strong>).
                  </p>
                  <p class="text-zinc-400">
                    <strong class="text-white">Inefficient (Slide 16):</strong> Subtracting 1 in a loop to convert pounds to kg takes O(weight) instead of O(1).
                  </p>
                </div>
              </div>

              <div class="xl:col-span-6 p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-3">
                <span class="font-bold text-white font-mono text-xs block">Introductory Algorithms Performance (Slide 19):</span>
                <div class="overflow-x-auto">
                  <table class="w-full text-xs font-mono text-left border-collapse">
                    <thead>
                      <tr class="bg-[#18181b] text-zinc-300 border-b border-white/15">
                        <th class="p-2.5">Algorithm</th>
                        <th class="p-2.5">Purpose</th>
                        <th class="p-2.5">Growth</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-white/10 text-zinc-200">
                      <tr>
                        <td class="p-2.5 font-bold text-white">ConvertPoundToKg (S13)</td>
                        <td class="p-2.5 text-zinc-400">Multiply by 0.454</td>
                        <td class="p-2.5 text-emerald-400 font-bold">O(1)</td>
                      </tr>
                      <tr>
                        <td class="p-2.5 font-bold text-white">SumDigits (S20)</td>
                        <td class="p-2.5 text-zinc-400">N / 10 + N % 10</td>
                        <td class="p-2.5 text-emerald-400 font-bold">O(1)</td>
                      </tr>
                      <tr>
                        <td class="p-2.5 font-bold text-white">SumOfNumbers (S9–11)</td>
                        <td class="p-2.5 text-zinc-400">Loop 1 to n</td>
                        <td class="p-2.5 text-[#c4b5fd] font-bold">O(n)</td>
                      </tr>
                      <tr>
                        <td class="p-2.5 font-bold text-white">FindMinInArray (S17)</td>
                        <td class="p-2.5 text-zinc-400">Scan n elements</td>
                        <td class="p-2.5 text-[#c4b5fd] font-bold">O(n)</td>
                      </tr>
                      <tr>
                        <td class="p-2.5 font-bold text-white">Prime (S18)</td>
                        <td class="p-2.5 text-zinc-400">Divisibility up to n-1</td>
                        <td class="p-2.5 text-amber-300 font-bold">O(1) – O(n)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          }

          <!-- TOPIC 3: EUCLIDEAN GCD -->
          @case (3) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-4 text-xs font-mono">
                <p class="text-sm font-sans text-zinc-200 leading-relaxed">
                  The <strong class="text-white">GCD</strong> of two natural numbers <code class="text-white">x, y</code> is the largest integer <code class="text-white">j</code> dividing both without remainder (Slide 21): <code class="text-emerald-400">mod(x, j) == 0 and mod(y, j) == 0</code>.
                </p>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div class="p-4 rounded-xl bg-[#09090b] border border-white/15 space-y-2">
                    <div class="flex justify-between">
                      <span class="font-bold text-white">1. Brute-Force (S22)</span>
                      <span class="text-rose-400">O(y)</span>
                    </div>
                    <pre class="text-zinc-400 text-[11px] leading-relaxed">r = min(x, y)
for j = 1 to r &#123;
  if (mod(x,j)==0 and mod(y,j)==0)
    largest = j
&#125;
output largest</pre>
                  </div>

                  <div class="p-4 rounded-xl bg-[#09090b] border border-[#6141ac]/50 space-y-2">
                    <div class="flex justify-between">
                      <span class="font-bold text-white">2. Euclid's GCD (S23–27)</span>
                      <span class="text-emerald-400">O(lg y)</span>
                    </div>
                    <pre class="text-zinc-100 text-[11px] leading-relaxed">while (y != 0) &#123;
  t = mod(x, y)
  x = y
  y = t
&#125;
output x</pre>
                  </div>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramEuclidGcd"
                  maxWidth="420px"
                  title="Euclidean GCD Loop (Slides 24–26)">
                </app-mermaid-renderer>
              </div>
            </div>
          }

          <!-- TOPIC 4: 100X HARDWARE BENCHMARK -->
          @case (4) {
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div class="xl:col-span-7 space-y-3 text-xs font-mono">
                <p class="text-sm font-sans text-zinc-200 leading-relaxed">
                  Slides 28–34 prove that <strong class="text-white">algorithmic efficiency beats 100x faster hardware</strong>:
                </p>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="text-white font-bold block">Fast PC A (10⁹ ops/sec)</span>
                    <span class="text-zinc-400 font-sans block">Runs Insertion Sort (<code class="text-white">2n²</code>)</span>
                    <span class="text-rose-400 font-bold text-sm block pt-1">2,000 sec (~33 min)</span>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-[#6141ac]/60 space-y-1">
                    <span class="text-white font-bold block">Slow PC B (10⁷ ops/sec)</span>
                    <span class="text-zinc-400 font-sans block">Runs Merge Sort (<code class="text-white">50n lg n</code>)</span>
                    <span class="text-emerald-400 font-bold text-sm block pt-1">~100 sec (20x faster!)</span>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="font-bold text-white font-mono block">10 Million Numbers (Slide 33):</span>
                    <p class="text-zinc-300">Insertion Sort: <strong class="text-rose-400">~2.3 days</strong> &bull; Merge Sort: <strong class="text-emerald-400">~20 mins</strong></p>
                  </div>
                  <div class="p-3.5 rounded-xl bg-[#09090b] border border-white/15 space-y-1">
                    <span class="font-bold text-white font-mono block">Crossover Point (Slide 34):</span>
                    <p class="text-zinc-300">For <code class="text-white">20n²</code> vs <code class="text-white">3n³</code>, <code class="text-emerald-400">20n²</code> wins starting at <code class="text-white">n &ge; 8</code>.</p>
                  </div>
                </div>
              </div>

              <div class="xl:col-span-5">
                <app-mermaid-renderer
                  [code]="diagramBenchmark"
                  maxWidth="520px"
                  title="100x Hardware vs Algorithm (Slides 29–32)">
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
export class Chapter1SummaryComponent {
  protected readonly engine = inject(AlgorithmEngineService);
  readonly activeTopic = signal<number>(0);

  readonly topics: SummaryTopic[] = [
    { id: 'def', num: '01', title: 'Algorithm Definition', slides: 'Slides 3–4, 6' },
    { id: 'proc', num: '02', title: 'Problem-Solving Process', slides: 'Slide 5' },
    { id: 'eff', num: '03', title: 'Correctness & Efficiency', slides: 'Slides 12–20' },
    { id: 'gcd', num: '04', title: 'Euclidean GCD', slides: 'Slides 21–27' },
    { id: 'bench', num: '05', title: '100x Hardware Benchmark', slides: 'Slides 28–34' },
  ];

  readonly diagramDefinition = `flowchart TD
    Instance["Problem Instance<br/>(Valid Inputs & Constraints)"] --> In["Input Values"]
    In --> Algo["Algorithm<br/>(Deterministic Steps)"]
    Algo --> Out["Output Values<br/>(Specified Result)"]

    style Instance fill:#111114,stroke:#ffffff,color:#ffffff
    style In fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Algo fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style Out fill:#111114,stroke:#ffffff,color:#ffffff
  `;

  readonly diagramProcess = `flowchart TD
    P["1. Real-World Problem"] --> A["Analysis Phase"]
    A --> Spec["2. Problem Specification"]
    Spec --> D["Design Phase"]
    D --> Alg["3. Algorithm Design"]
    Alg --> I["Implementation Phase"]
    I --> Code["4. Program Code"]
    Code --> C["Compilation Phase"]
    C --> Exec["5. Executable Solution"]

    style P fill:#111114,stroke:#ffffff,color:#ffffff
    style Spec fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Alg fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style Code fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Exec fill:#111114,stroke:#ffffff,color:#ffffff
  `;

  readonly diagramEuclidGcd = `flowchart TD
    Start(["Input: Natural numbers x, y"]) --> Check{"Is y != 0 ?"}
    Check -- Yes --> Rem["t = mod(x, y)"]
    Rem --> Shift["x = y, y = t"]
    Shift --> Check
    Check -- No --> Output(["Output GCD = x"])

    style Start fill:#111114,stroke:#ffffff,color:#ffffff
    style Check fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style Rem fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Shift fill:#111114,stroke:#a1a1aa,color:#ffffff
    style Output fill:#111114,stroke:#ffffff,color:#ffffff
  `;

  readonly diagramBenchmark = `flowchart TD
    FastHW["Fast PC A (10⁹ ops) + Insertion Sort O(n²)"] --> A_Time["2,000 Seconds (~33.3 min)"]
    SlowHW["Slow PC B (10⁷ ops) + Merge Sort O(n log n)"] --> B_Time["~100 Seconds (~1.6 min)"]
    A_Time --> Winner["Slow PC B finishes 20x FASTER!"]
    B_Time --> Winner

    style FastHW fill:#111114,stroke:#a1a1aa,color:#ffffff
    style SlowHW fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
    style A_Time fill:#111114,stroke:#ffffff,color:#ffffff
    style B_Time fill:#111114,stroke:#ffffff,color:#ffffff
    style Winner fill:#19191c,stroke:#6141ac,stroke-width:2px,color:#ffffff
  `;
}
