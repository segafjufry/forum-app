/**
 * Skenario pengujian
 *
 * - VoteButtons component
 *   - should show the number of up votes and down votes
 *   - should call onVote with up when the like button is clicked
 *   - should call onVote with neutral when the like button is clicked again
 *   - should mark the button as pressed when the user has voted
 *   - should disable both buttons when the user is not logged in
 */
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VoteButtons from './VoteButtons';

describe('VoteButtons component', () => {
  it('should show the number of up votes and down votes', () => {
    render(
      <VoteButtons
        upVotesBy={['u2', 'u3']}
        downVotesBy={['u4']}
        authUserId="u1"
        onVote={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: 'Suka, 2 suara' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tidak suka, 1 suara' })).toBeInTheDocument();
  });

  it('should call onVote with up when the like button is clicked', async () => {
    const onVote = vi.fn();
    const user = userEvent.setup();
    render(<VoteButtons upVotesBy={[]} downVotesBy={[]} authUserId="u1" onVote={onVote} />);

    await user.click(screen.getByRole('button', { name: 'Suka, 0 suara' }));

    expect(onVote).toHaveBeenCalledWith('up');
  });

  it('should call onVote with neutral when the like button is clicked again', async () => {
    const onVote = vi.fn();
    const user = userEvent.setup();
    render(<VoteButtons upVotesBy={['u1']} downVotesBy={[]} authUserId="u1" onVote={onVote} />);

    await user.click(screen.getByRole('button', { name: 'Suka, 1 suara' }));

    expect(onVote).toHaveBeenCalledWith('neutral');
  });

  it('should mark the button as pressed when the user has voted', () => {
    render(<VoteButtons upVotesBy={[]} downVotesBy={['u1']} authUserId="u1" onVote={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Tidak suka, 1 suara' }))
      .toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Suka, 0 suara' }))
      .toHaveAttribute('aria-pressed', 'false');
  });

  it('should disable both buttons when the user is not logged in', () => {
    render(<VoteButtons upVotesBy={[]} downVotesBy={[]} authUserId="" onVote={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Suka, 0 suara' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Tidak suka, 0 suara' })).toBeDisabled();
  });
});
