import { describe, it, expect } from 'vitest';
import { calculateGradeSummary } from './gradeCalculator';

describe('calculateGradeSummary', () => {
  // 1. Valid input
  it('calculates average, letter grade B, and passing status for valid scores', () => {
    const result = calculateGradeSummary([80, 85, 90]);
    expect(result).toEqual({
      average: 85,
      letter: 'B',
      passed: true
    });
  });

  // 2. Alternative outcome (failing grade)
  it('returns letter grade F and passed=false when average is below 60', () => {
    const result = calculateGradeSummary([45, 55, 50]);
    expect(result).toEqual({
      average: 50,
      letter: 'F',
      passed: false
    });
  });

  // 3. Boundary input (exact 90.0 threshold for A)
  it('handles exact boundary value of 90 as letter grade A', () => {
    const result = calculateGradeSummary([90, 90]);
    expect(result.letter).toBe('A');
    expect(result.passed).toBe(true);
  });

  // 4. Invalid input (out-of-range and empty array)
  it('throws an error for out-of-range scores or empty input', () => {
    expect(() => calculateGradeSummary([105, 80])).toThrow('All scores must be numbers between 0 and 100.');
    expect(() => calculateGradeSummary([-5, 70])).toThrow('All scores must be numbers between 0 and 100.');
    expect(() => calculateGradeSummary([])).toThrow('At least one score is required.');
  });
});