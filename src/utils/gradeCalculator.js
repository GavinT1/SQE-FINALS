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

export function generateDetailedAnalytics(scores) {
  if (!scores || scores.length === 0) {
    return { count: 0, min: 0, max: 0, avg: 0, range: 0, status: 'EMPTY' };
  }
  let min = scores[0];
  let max = scores[0];
  let sum = 0;
  let passingCount = 0;
  let failingCount = 0;

  for (let i = 0; i < scores.length; i++) {
    const current = scores[i];
    if (current < min) {
      min = current;
    }
    if (current > max) {
      max = current;
    }
    if (current >= 60) {
      passingCount++;
    } else {
      failingCount++;
    }
    sum += current;
  }

  const avg = sum / scores.length;
  const range = max - min;
  const status = avg >= 75 ? 'EXCELLENT' : 'NEEDS_IMPROVEMENT';
  return { count: scores.length, min, max, avg, range, passingCount, failingCount, status };
}