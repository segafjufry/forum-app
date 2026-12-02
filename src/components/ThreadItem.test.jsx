/**
 * Skenario pengujian
 *
 * - ThreadItem component
 *   - should show the title as a link to the thread detail page
 *   - should show a plain text snippet of the body without HTML tags
 *   - should show the category, the owner name and the number of comments
 *   - should call vote with the thread id when the like button is clicked
 */
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ThreadItem from './ThreadItem';

const thread = {
  id: 'thread-1',
  title: 'Belajar Redux',
  body: '<p>Halo <b>dunia</b></p>',
  category: 'react',
  createdAt: '2026-01-01T00:00:00.000Z',
  totalComments: 3,
  upVotesBy: [],
  downVotesBy: [],
  owner: { name: 'Budi', avatar: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' },
};

function renderThreadItem(props = {}) {
  return render(
    <MemoryRouter>
      <ThreadItem thread={thread} authUserId="user-1" vote={vi.fn()} {...props} />
    </MemoryRouter>,
  );
}

describe('ThreadItem component', () => {
  it('should show the title as a link to the thread detail page', () => {
    renderThreadItem();

    expect(screen.getByRole('link', { name: 'Belajar Redux' }))
      .toHaveAttribute('href', '/threads/thread-1');
  });

  it('should show a plain text snippet of the body without HTML tags', () => {
    renderThreadItem();

    expect(screen.getByText('Halo dunia')).toBeInTheDocument();
  });

  it('should show the category, the owner name and the number of comments', () => {
    renderThreadItem();

    expect(screen.getByText('#react')).toBeInTheDocument();
    expect(screen.getByText('Budi')).toBeInTheDocument();
    expect(screen.getByText('3 komentar')).toBeInTheDocument();
  });

  it('should call vote with the thread id when the like button is clicked', async () => {
    const vote = vi.fn();
    const user = userEvent.setup();
    renderThreadItem({ vote });

    await user.click(screen.getByRole('button', { name: 'Suka, 0 suara' }));

    expect(vote).toHaveBeenCalledWith('thread-1', 'up');
  });
});
