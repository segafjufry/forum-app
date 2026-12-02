/**
 * Skenario pengujian
 *
 * - asyncVoteThread thunk
 *   - should apply the vote first (optimistic) and call the API when the request succeeds
 *   - should roll back to neutral when a new vote fails
 *   - should roll back to the previous vote when changing the vote fails
 *   - should do nothing when the user is not logged in
 *
 * - asyncAddThread thunk
 *   - should call the API and toggle the loading when creating a thread succeeds
 *   - should hide the loading and throw the error when creating a thread fails
 */
import {
  afterEach, describe, expect, it, vi,
} from 'vitest';
import api from '../../api/api';
import { hideLoading, showLoading } from '../loading/slice';
import { setThreadVote } from './slice';
import { asyncAddThread, asyncVoteThread } from './thunk';

function createGetState(authUser, upVotesBy = [], downVotesBy = []) {
  return vi.fn(() => ({
    authUser,
    threads: [{ id: 'thread-1', upVotesBy, downVotesBy }],
  }));
}

describe('asyncVoteThread thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should apply the vote first (optimistic) and call the API when the request succeeds', async () => {
    const voteThread = vi.spyOn(api, 'voteThread').mockResolvedValue({});
    const dispatch = vi.fn();
    const getState = createGetState({ id: 'user-1' });

    await asyncVoteThread({ threadId: 'thread-1', voteType: 'up' })(dispatch, getState);

    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith(
      setThreadVote({ threadId: 'thread-1', userId: 'user-1', voteType: 'up' }),
    );
    expect(voteThread).toHaveBeenCalledWith('thread-1', 'up');
  });

  it('should roll back to neutral when a new vote fails', async () => {
    vi.spyOn(api, 'voteThread').mockRejectedValue(new Error('network error'));
    const dispatch = vi.fn();
    const getState = createGetState({ id: 'user-1' });

    await asyncVoteThread({ threadId: 'thread-1', voteType: 'up' })(dispatch, getState);

    expect(dispatch).toHaveBeenNthCalledWith(
      1,
      setThreadVote({ threadId: 'thread-1', userId: 'user-1', voteType: 'up' }),
    );
    expect(dispatch).toHaveBeenNthCalledWith(
      2,
      setThreadVote({ threadId: 'thread-1', userId: 'user-1', voteType: 'neutral' }),
    );
  });

  it('should roll back to the previous vote when changing the vote fails', async () => {
    vi.spyOn(api, 'voteThread').mockRejectedValue(new Error('network error'));
    const dispatch = vi.fn();
    const getState = createGetState({ id: 'user-1' }, ['user-1'], []);

    await asyncVoteThread({ threadId: 'thread-1', voteType: 'down' })(dispatch, getState);

    expect(dispatch).toHaveBeenNthCalledWith(
      2,
      setThreadVote({ threadId: 'thread-1', userId: 'user-1', voteType: 'up' }),
    );
  });

  it('should do nothing when the user is not logged in', async () => {
    const voteThread = vi.spyOn(api, 'voteThread').mockResolvedValue({});
    const dispatch = vi.fn();
    const getState = createGetState(null);

    await asyncVoteThread({ threadId: 'thread-1', voteType: 'up' })(dispatch, getState);

    expect(dispatch).not.toHaveBeenCalled();
    expect(voteThread).not.toHaveBeenCalled();
  });
});

describe('asyncAddThread thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should call the API and toggle the loading when creating a thread succeeds', async () => {
    const createThread = vi.spyOn(api, 'createThread').mockResolvedValue({ id: 'thread-9' });
    const dispatch = vi.fn();

    await asyncAddThread({ title: 'Judul', body: 'Isi', category: '' })(dispatch);

    expect(createThread).toHaveBeenCalledWith({
      title: 'Judul',
      body: 'Isi',
      category: undefined,
    });
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });

  it('should hide the loading and throw the error when creating a thread fails', async () => {
    vi.spyOn(api, 'createThread').mockRejectedValue(new Error('Unauthorized'));
    const dispatch = vi.fn();

    await expect(
      asyncAddThread({ title: 'Judul', body: 'Isi', category: 'react' })(dispatch),
    ).rejects.toThrow('Unauthorized');

    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });
});
