/**
 * Skenario pengujian
 *
 * - getVoteType function
 *   - should return up when the user is in upVotesBy
 *   - should return down when the user is in downVotesBy
 *   - should return neutral when the user has not voted
 *
 * - computeVotes function
 *   - should add the user to upVotesBy when voteType is up
 *   - should move the user to downVotesBy when the vote changes from up to down
 *   - should remove the user from both lists when voteType is neutral
 *   - should not change the original arrays
 */
import { describe, expect, it } from 'vitest';
import { computeVotes, getVoteType } from './vote';

describe('getVoteType function', () => {
  it('should return up when the user is in upVotesBy', () => {
    expect(getVoteType({ upVotesBy: ['u1'], downVotesBy: [] }, 'u1')).toBe('up');
  });

  it('should return down when the user is in downVotesBy', () => {
    expect(getVoteType({ upVotesBy: [], downVotesBy: ['u1'] }, 'u1')).toBe('down');
  });

  it('should return neutral when the user has not voted', () => {
    expect(getVoteType({ upVotesBy: ['u2'], downVotesBy: ['u3'] }, 'u1')).toBe('neutral');
  });
});

describe('computeVotes function', () => {
  it('should add the user to upVotesBy when voteType is up', () => {
    const result = computeVotes({ upVotesBy: ['u2'], downVotesBy: [] }, 'u1', 'up');

    expect(result).toEqual({ upVotesBy: ['u2', 'u1'], downVotesBy: [] });
  });

  it('should move the user to downVotesBy when the vote changes from up to down', () => {
    const result = computeVotes({ upVotesBy: ['u1'], downVotesBy: [] }, 'u1', 'down');

    expect(result).toEqual({ upVotesBy: [], downVotesBy: ['u1'] });
  });

  it('should remove the user from both lists when voteType is neutral', () => {
    const result = computeVotes({ upVotesBy: ['u1'], downVotesBy: ['u2'] }, 'u1', 'neutral');

    expect(result).toEqual({ upVotesBy: [], downVotesBy: ['u2'] });
  });

  it('should not change the original arrays', () => {
    const votes = { upVotesBy: ['u1'], downVotesBy: [] };

    computeVotes(votes, 'u1', 'down');

    expect(votes).toEqual({ upVotesBy: ['u1'], downVotesBy: [] });
  });
});
