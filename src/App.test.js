// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoNFTSync title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoNFTSync/i);
    expect(titleElement).toBeInTheDocument();
});
