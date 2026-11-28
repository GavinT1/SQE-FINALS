export function calculateGradeSummary(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    throw new Error('At least one score is required.');
  }

  for (const score of scores) {
    if (typeof score !== 'number' || Number.isNaN(score) || score < 0 || score > 100) {
      throw new Error('All scores must be numbers between 0 and 100.');
    }
  }

  const sum = scores.reduce((acc, val) => acc + val, 0);
  const average = Number((sum / scores.length).toFixed(2));

  let letter = 'F';
  if (average >= 90) letter = 'A';
  else if (average >= 80) letter = 'B';
  else if (average >= 70) letter = 'C';
  else if (average >= 60) letter = 'D';

  return {
    average,
    letter,
    passed: average >= 60
  };
}

  export function calculateDetailedBreakdown(scores) {
  if (!scores || scores.length === 0) return { min: 0, max: 0, avg: 0, status: 'EMPTY' };
  let min = scores[0];
  let max = scores[0];
  let sum = 0;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] < min) min = scores[i];
    if (scores[i] > max) max = scores[i];
    sum += scores[i];
  }
  const avg = sum / scores.length;
  const status = avg >= 75 ? 'PASS' : 'FAIL';
  return { min, max, avg, status };
}
