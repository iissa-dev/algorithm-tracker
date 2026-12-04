import {
  AlgorithmMetadata,
  AlgorithmStep,
  AlgorithmStrategy,
  SupportedLanguage,
} from '../models/algorithm.model';

export class EuclideanGcdStrategy implements AlgorithmStrategy {
  readonly metadata: AlgorithmMetadata = {
    id: 'euclidean-gcd',
    nameEn: 'Euclidean GCD',
    nameAr: 'خوارزمية إقليدس (GCD)',
    chapterNumber: 1,
    chapterTitle: 'Chapter 1: The Role of Algorithms in Computing',
    categoryAr: 'خوارزميات الأعداد (Number Theory)',
    descriptionAr: 'حساب القاسم المشترك الأكبر لعددين طبيعيين x و y باستخدام باقي القسمة المتكرر mod(x, y).',
    badge: 'Chapter 1',
    status: 'active',
    isSearchAlgorithm: false,
    timeComplexity: {
      best: 'O(1)',
      average: 'O(lg y)',
      worst: 'O(lg y)',
    },
    spaceComplexity: 'O(1)',
    stable: true,
    inPlace: true,
  };

  readonly codeSnippets: Record<SupportedLanguage, string[]> = {
    pseudocode: [
      '// Chapter 1: Euclidean GCD(x, y)',
      'GCD(x, y) {',
      '  while (y != 0) {',
      '    t = mod(x, y)',
      '    x = y',
      '    y = t',
      '  }',
      '  Output x',
      '}',
    ],
    csharp: [
      '// Chapter 1: Euclidean GCD C#',
      'int GCD(int x, int y) {',
      '    while (y != 0) {',
      '        int t = x % y;',
      '        x = y;',
      '        y = t;',
      '    }',
      '    return x;',
      '}',
    ],
    cpp: [
      '// Chapter 1: Euclidean GCD C++',
      'int gcd(int x, int y) {',
      '    while (y != 0) {',
      '        int t = x % y;',
      '        x = y;',
      '        y = t;',
      '    }',
      '    return x;',
      '}',
    ],
  };

  static getHighlightedLine(logicalLineId: number, _lang: SupportedLanguage): number {
    // All 3 languages align 1:1 on lines 2..8
    return logicalLineId;
  }

  generateSteps(inputArray: number[]): AlgorithmStep[] {
    let x = Math.abs(Math.floor(inputArray[0] ?? 32)) || 32;
    let y = Math.abs(Math.floor(inputArray[1] ?? 80));
    if (inputArray.length < 2) {
      y = 80;
    }

    const steps: AlgorithmStep[] = [];
    let t: number | null = null;
    let iter = 0;

    steps.push({
      stepIndex: 0,
      totalSteps: 0,
      array: [x, y],
      activeIndices: [0, 1],
      sortedIndices: [],
      key: null,
      lineCodeNumber: 2,
      phaseNameAr: 'البداية (Init)',
      descriptionAr: `تهيئة الخوارزمية لحساب القاسم المشترك الأكبر للعددين x = ${x} و y = ${y}.`,
      actionType: 'init',
      variables: { i: x, j: y, key: t },
    });

    while (y !== 0 && iter < 50) {
      iter++;

      // Check while (y != 0)
      steps.push({
        stepIndex: 0,
        totalSteps: 0,
        array: t !== null ? [x, y, t] : [x, y],
        activeIndices: [1],
        sortedIndices: [],
        key: null,
        lineCodeNumber: 3,
        phaseNameAr: `التحقق من الشرط (الدورة ${iter})`,
        descriptionAr: `فحص شرط الحلقة: هل y != 0؟ القيمة الحالية y = ${y} ≠ 0 (صحيح)، ندخل الحلقة.`,
        actionType: 'compare',
        variables: { i: x, j: y, key: t },
      });

      // Compute t = mod(x, y)
      t = x % y;
      steps.push({
        stepIndex: 0,
        totalSteps: 0,
        array: [x, y, t],
        activeIndices: [0, 1, 2],
        sortedIndices: [],
        key: { value: t, fromIndex: 2 },
        lineCodeNumber: 4,
        phaseNameAr: 'حساب باقي القسمة (mod)',
        descriptionAr: `حساب باقي القسمة: t = mod(${x}, ${y}) = ${t}.`,
        actionType: 'divide',
        variables: { i: x, j: y, key: t },
      });

      // x = y
      const oldX = x;
      x = y;
      steps.push({
        stepIndex: 0,
        totalSteps: 0,
        array: [x, y, t],
        activeIndices: [0, 1],
        sortedIndices: [],
        key: { value: t, fromIndex: 2 },
        lineCodeNumber: 5,
        phaseNameAr: 'تحديث x',
        descriptionAr: `تحديث قيمة x من ${oldX} لتصبح مساوية لقيمة y الحالية (${x}).`,
        actionType: 'shift',
        variables: { i: x, j: y, key: t },
      });

      // y = t
      y = t;
      steps.push({
        stepIndex: 0,
        totalSteps: 0,
        array: [x, y, t],
        activeIndices: [1, 2],
        sortedIndices: [],
        key: { value: t, fromIndex: 2 },
        lineCodeNumber: 6,
        phaseNameAr: 'تحديث y',
        descriptionAr: `تحديث قيمة y لتصبح مساوية للباقي t = ${y}.`,
        actionType: 'shift',
        variables: { i: x, j: y, key: t },
      });
    }

    // Condition fails: y == 0
    steps.push({
      stepIndex: 0,
      totalSteps: 0,
      array: [x, y],
      activeIndices: [1],
      sortedIndices: [0],
      key: null,
      lineCodeNumber: 3,
      phaseNameAr: 'توقف الحلقة',
      descriptionAr: `فحص شرط الحلقة: y = 0، إذن الشرط (y != 0) خاطئ ونخرج من الحلقة.`,
      actionType: 'compare',
      variables: { i: x, j: y, key: t },
    });

    // Output x
    steps.push({
      stepIndex: 0,
      totalSteps: 0,
      array: [x],
      activeIndices: [0],
      sortedIndices: [0],
      key: null,
      lineCodeNumber: 8,
      phaseNameAr: 'النتيجة النهائية (GCD)',
      descriptionAr: `انتهت الخوارزمية! القاسم المشترك الأكبر (Output x) هو ${x}.`,
      actionType: 'found',
      variables: { i: x, j: y, key: t },
    });

    const total = steps.length;
    return steps.map((s, idx) => ({
      ...s,
      stepIndex: idx,
      totalSteps: total,
      memory: {
        stack: [
          {
            fnName: `GCD(x=${s.variables.i}, y=${s.variables.j})`,
            isActive: true,
            vars: [
              { name: 'x', value: String(s.variables.i ?? '—') },
              { name: 'y', value: String(s.variables.j ?? '—') },
              { name: 't', value: s.variables.key !== null && s.variables.key !== undefined ? String(s.variables.key) : '—' },
            ],
          },
        ],
        heap: [],
        noteAr: 'خوارزمية إقليدس (GCD) تستخدم إطار Stack واحد فقط ولا تحجز أي مصفوفات في الـ Heap (O(1) Space).',
      },
    }));
  }
}
