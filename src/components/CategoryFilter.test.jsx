/**
 * Skenario pengujian
 *
 * - CategoryFilter component
 *   - should show the all button and a button for every category
 *   - should call onSelect with the category when a category button is clicked
 *   - should call onSelect with an empty string when the all button is clicked
 *   - should mark the selected category as pressed
 *   - should render nothing when there are no categories
 */
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CategoryFilter from './CategoryFilter';

describe('CategoryFilter component', () => {
  it('should show the all button and a button for every category', () => {
    render(<CategoryFilter categories={['react', 'redux']} selected="" onSelect={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Semua' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '#react' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '#redux' })).toBeInTheDocument();
  });

  it('should call onSelect with the category when a category button is clicked', async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<CategoryFilter categories={['react', 'redux']} selected="" onSelect={onSelect} />);

    await user.click(screen.getByRole('button', { name: '#redux' }));

    expect(onSelect).toHaveBeenCalledWith('redux');
  });

  it('should call onSelect with an empty string when the all button is clicked', async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<CategoryFilter categories={['react']} selected="react" onSelect={onSelect} />);

    await user.click(screen.getByRole('button', { name: 'Semua' }));

    expect(onSelect).toHaveBeenCalledWith('');
  });

  it('should mark the selected category as pressed', () => {
    render(<CategoryFilter categories={['react', 'redux']} selected="react" onSelect={vi.fn()} />);

    expect(screen.getByRole('button', { name: '#react' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Semua' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('should render nothing when there are no categories', () => {
    const { container } = render(
      <CategoryFilter categories={[]} selected="" onSelect={vi.fn()} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
