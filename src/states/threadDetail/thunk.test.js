/**
 * Skenario pengujian
 *
 * - asyncReceiveThreadDetail thunk
 *   - should dispatch setThreadDetail when fetching the thread succeeds
 *   - should dispatch setThreadNotFound when fetching the thread fails
 *
 * - asyncAddComment thunk
 *   - should add the comment with the avatar of the logged in user when it succeeds
 *   - should hide the loading and throw the error when it fails
 *
 * - asyncVoteComment thunk
 *   - should apply the vote first (optimistic) and call the API when it succeeds
 *   - should roll back to the previous vote when it fails
 *
 * - asyncVoteThreadDetail thunk
 *   - should apply the vote first (optimistic) and call the API when it succeeds
 */
import {
  afterEach, describe, expect, it, vi,
} from 'vitest';
import api from '../../api/api';
import { hideLoading, showLoading } from '../loading/slice';
import {
  addComment, setCommentVote, setDetailThreadVote, setThreadDetail, setThreadNotFound,
} from './slice';
import {
  asyncAddComment,
  asyncReceiveThreadDetail,
  asyncVoteComment,
  asyncVoteThreadDetail,
} from './thunk';

const fakeThread = {
  id: 'thread-1',
  title: 'Belajar Redux',
  upVotesBy: [],
  downVotesBy: [],
  comments: [{ id: 'comment-1', upVotesBy: ['user-1'], downVotesBy: [] }],
};

const fakeComment = {
  id: 'comment-2',
  content: 'Halo',
  createdAt: '2026-01-01T00:00:00.000Z',
  upVotesBy: [],
  downVotesBy: [],
  owner: { id: 'user-1', name: 'Budi', email: 'budi@example.com' },
};

const authUser = { id: 'user-1', avatar: 'https://example.com/budi.png' };

describe('asyncReceiveThreadDetail thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should dispatch setThreadDetail when fetching the thread succeeds', async () => {
    vi.spyOn(api, 'getThreadDetail').mockResolvedValue(fakeThread);
    const dispatch = vi.fn();

    await asyncReceiveThreadDetail('thread-1')(dispatch);

    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(setThreadDetail(fakeThread));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });

  it('should dispatch setThreadNotFound when fetching the thread fails', async () => {
    vi.spyOn(api, 'getThreadDetail').mockRejectedValue(new Error('thread not found'));
    const dispatch = vi.fn();

    await asyncReceiveThreadDetail('unknown')(dispatch);

    expect(dispatch).toHaveBeenCalledWith(setThreadNotFound());
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });
});

describe('asyncAddComment thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should add the comment with the avatar of the logged in user when it succeeds', async () => {
    const createComment = vi.spyOn(api, 'createComment').mockResolvedValue(fakeComment);
    const dispatch = vi.fn();
    const getState = vi.fn(() => ({ authUser }));

    await asyncAddComment({ threadId: 'thread-1', content: 'Halo' })(dispatch, getState);

    expect(createComment).toHaveBeenCalledWith({ threadId: 'thread-1', content: 'Halo' });
    expect(dispatch).toHaveBeenCalledWith(addComment({
      ...fakeComment,
      owner: { ...fakeComment.owner, avatar: authUser.avatar },
    }));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });

  it('should hide the loading and throw the error when it fails', async () => {
    vi.spyOn(api, 'createComment').mockRejectedValue(new Error('Unauthorized'));
    const dispatch = vi.fn();
    const getState = vi.fn(() => ({ authUser }));

    await expect(
      asyncAddComment({ threadId: 'thread-1', content: 'Halo' })(dispatch, getState),
    ).rejects.toThrow('Unauthorized');

    expect(dispatch).toHaveBeenCalledWith(hideLoading());
    expect(dispatch).not.toHaveBeenCalledWith(expect.objectContaining({ type: addComment.type }));
  });
});

describe('asyncVoteComment thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should apply the vote first (optimistic) and call the API when it succeeds', async () => {
    const voteComment = vi.spyOn(api, 'voteComment').mockResolvedValue({});
    const dispatch = vi.fn();
    const getState = vi.fn(() => ({ authUser, threadDetail: { thread: fakeThread } }));

    await asyncVoteComment({ commentId: 'comment-1', voteType: 'neutral' })(dispatch, getState);

    expect(dispatch).toHaveBeenCalledWith(
      setCommentVote({ commentId: 'comment-1', userId: 'user-1', voteType: 'neutral' }),
    );
    expect(voteComment).toHaveBeenCalledWith('thread-1', 'comment-1', 'neutral');
  });

  it('should roll back to the previous vote when it fails', async () => {
    vi.spyOn(api, 'voteComment').mockRejectedValue(new Error('network error'));
    const dispatch = vi.fn();
    const getState = vi.fn(() => ({ authUser, threadDetail: { thread: fakeThread } }));

    await asyncVoteComment({ commentId: 'comment-1', voteType: 'down' })(dispatch, getState);

    expect(dispatch).toHaveBeenNthCalledWith(
      1,
      setCommentVote({ commentId: 'comment-1', userId: 'user-1', voteType: 'down' }),
    );
    expect(dispatch).toHaveBeenNthCalledWith(
      2,
      setCommentVote({ commentId: 'comment-1', userId: 'user-1', voteType: 'up' }),
    );
  });
});

describe('asyncVoteThreadDetail thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should apply the vote first (optimistic) and call the API when it succeeds', async () => {
    const voteThread = vi.spyOn(api, 'voteThread').mockResolvedValue({});
    const dispatch = vi.fn();
    const getState = vi.fn(() => ({ authUser, threadDetail: { thread: fakeThread } }));

    await asyncVoteThreadDetail({ voteType: 'up' })(dispatch, getState);

    expect(dispatch).toHaveBeenCalledWith(
      setDetailThreadVote({ userId: 'user-1', voteType: 'up' }),
    );
    expect(voteThread).toHaveBeenCalledWith('thread-1', 'up');
  });
});
