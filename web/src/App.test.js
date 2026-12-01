import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the GitHub sign-in link on the home route', () => {
  render(<App />);
  const linkElement = screen.getByRole('link', { name: /sign in with github/i });
  expect(linkElement).toBeInTheDocument();
});
