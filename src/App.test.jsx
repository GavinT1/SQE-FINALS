import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  it('renders calculator and displays computed grade on submit', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /calculate grade/i });
    fireEvent.click(button);

    expect(screen.getByText(/85%/i)).toBeTruthy();
    expect(screen.getByText(/Passed/i)).toBeTruthy();
  });

  it('displays error message when invalid score is entered', () => {
    render(<App />);
    const input = screen.getByLabelText(/enter comma-separated scores/i);
    fireEvent.change(input, { target: { value: '150, 80' } });
    fireEvent.click(screen.getByRole('button', { name: /calculate grade/i }));

    expect(screen.getByRole('alert').textContent).toContain('between 0 and 100');
  });
});