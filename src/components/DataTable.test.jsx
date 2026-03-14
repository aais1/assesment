import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import DataTable from './DataTable';
import { expect, test, describe, vi, beforeEach } from 'vitest';

describe('DataTable Component', () => {
  const mockProducts = [
    { id: 1, title: 'Apple', category: 'fruit', price: 1.99 },
    { id: 2, title: 'Banana', category: 'fruit', price: 0.99 },
  ];

  beforeEach(() => {
    // Reset fetch mock before each test
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ products: mockProducts }),
      })
    );
  });

  test('renders loading state initially', () => {
    // Override fetch to not resolve immediately
    global.fetch = vi.fn(() => new Promise(() => {}));
    const { container } = render(<DataTable />);
    // Check if the lucide-react Loader2 is somewhat present (we check the spin class)
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  test('renders product data after fetching', async () => {
    render(<DataTable />);

    // Wait for the data to be loaded and displayed
    await waitFor(() => {
      expect(screen.getByText('Apple')).toBeInTheDocument();
      expect(screen.getByText('Banana')).toBeInTheDocument();
    });
  });

  test('filters data based on search input', async () => {
    render(<DataTable />);

    await waitFor(() => {
      expect(screen.getByText('Apple')).toBeInTheDocument();
      expect(screen.getByText('Banana')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/search products/i);
    
    // Search for Apple
    fireEvent.change(searchInput, { target: { value: 'Apple' } });

    // Banana should disappear, Apple should remain
    await waitFor(() => {
      expect(screen.queryByText('Banana')).not.toBeInTheDocument();
      expect(screen.getByText('Apple')).toBeInTheDocument();
    });
  });
});
