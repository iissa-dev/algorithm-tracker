import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { AlgorithmEngineService } from './algorithm-engine.service';
import { AlgorithmRegistryService } from '../algorithms/algorithm-registry.service';

describe('AlgorithmEngineService', () => {
  let service: AlgorithmEngineService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AlgorithmEngineService, AlgorithmRegistryService],
    });
    service = TestBed.inject(AlgorithmEngineService);
  });

  it('should initialize with 4 algorithms from Chapters 2 & 3', () => {
    expect(service.catalog().length).toBe(4);
    const ids = service.catalog().map((a) => a.id);
    expect(ids).toContain('insertion-sort');
    expect(ids).toContain('merge-sort');
    expect(ids).toContain('quick-sort');
    expect(ids).toContain('sequential-search');
  });

  it('should step forward and backward correctly', () => {
    expect(service.currentStepIndex()).toBe(0);
    service.stepForward();
    expect(service.currentStepIndex()).toBe(1);
    service.stepBackward();
    expect(service.currentStepIndex()).toBe(0);
  });

  it('should switch algorithm to merge sort and compute steps', () => {
    service.openVisualizer('merge-sort');
    expect(service.selectedAlgorithmId()).toBe('merge-sort');
    expect(service.steps().length).toBeGreaterThan(0);
    expect(service.currentAlgorithm().metadata.chapterNumber).toBe(2);
  });

  it('should switch algorithm to quick sort and compute steps', () => {
    service.openVisualizer('quick-sort');
    expect(service.selectedAlgorithmId()).toBe('quick-sort');
    expect(service.steps().length).toBeGreaterThan(0);
    expect(service.currentAlgorithm().metadata.chapterNumber).toBe(2);
    expect(service.currentAlgorithm().metadata.hasTreeVisualization).toBe(true);
  });

  it('should switch algorithm to sequential search and search target', () => {
    service.openVisualizer('sequential-search');
    service.setSearchTarget(10);
    expect(service.selectedAlgorithmId()).toBe('sequential-search');
    expect(service.currentAlgorithm().metadata.chapterNumber).toBe(3);
  });

  it('should restore the default array when switching from euclidean-gcd to quick-sort', () => {
    service.openVisualizer('euclidean-gcd');
    expect(service.currentArray()).toEqual([32, 80]);

    service.openVisualizer('quick-sort');
    expect(service.selectedAlgorithmId()).toBe('quick-sort');
    expect(service.currentArray()).toEqual([29, 10, 14, 37, 13]);
    expect(service.steps()[0].array).toEqual([29, 10, 14, 37, 13]);
  });

  it('should reverse and nearly-sort custom user array elements', () => {
    const res = service.setCustomArrayFromString('١٠, 50؛ 30 20');
    expect(res.success).toBe(true);
    expect(service.currentArray()).toEqual([10, 50, 30, 20]);

    service.generateReversedArray(6, service.currentArray());
    expect(service.currentArray()).toEqual([50, 30, 20, 10]);

    service.generateNearlySortedArray(service.currentArray());
    expect(service.currentArray()).toEqual([10, 30, 20, 50]);
  });
});
