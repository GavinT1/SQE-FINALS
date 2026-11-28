import { useState } from 'react';
import { calculateGradeSummary } from './utils/gradeCalculator';

export default function App() {
  const [input, setInput] = useState('85, 92, 78');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = (e) => {
    e.preventDefault();
    setError('');
    try {
      const parsed = input
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item !== '')
        .map(Number);
      setResult(calculateGradeSummary(parsed));
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: '480px', margin: '3rem auto', fontFamily: 'sans-serif' }}>
      <h1>Student Grade Calculator</h1>
      <form onSubmit={handleCalculate}>
        <label htmlFor="scores-input">Enter comma-separated scores (0–100):</label>
        <input
          id="scores-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ width: '100%', padding: '8px', margin: '8px 0' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>
          Calculate Grade
        </button>
      </form>

      {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div style={{ marginTop: '1rem', padding: '1rem', border: '1px solid #ccc' }}>
          <p><strong>Average:</strong> {result.average}%</p>
          <p><strong>Letter Grade:</strong> {result.letter}</p>
          <p><strong>Status:</strong> {result.passed ? 'Passed' : 'Failed'}</p>
        </div>
      )}
    </div>
  );
}