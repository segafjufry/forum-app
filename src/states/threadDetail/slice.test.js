/**
 * Skenario pengujian
 *
 * - threadDetailReducer function
 *   - should return the initial state when given by unknown action
 *   - should store the thread and reset notFound when given by setThreadDetail action
 *   - should clear the thread and set notFound when given by setThreadNotFound action
 *   - should return the initial state when given by clearThreadDetail action
 *   - should put the new comment at the top when given by addComment action
 *   - should update the thread votes when given by setDetailThreadVote action
 *   - should update only the targeted comment when given by setCommentVote action
 *   - should keep the state when the comment id is not found
 *   - should keep the state when there is no thread and a vote arrives
 */
import { describe, expect, it } from 'vitest';
import threadDetailReducer, {
  addComment,
  clearThreadDetail,
  setCommentVote,
  setDetailThreadVote,
  setThreadDetail,
  setThreadNotFound,
} from './slice';

const initialState = { thread: null, notFound: false };

const thread = {
  id: 'thread-1',
  title: 'Belajar Redux',
  upVotesBy: [],
  downVotesBy: [],
  comments: [
    { id: 'comment-1', content: 'Halo', upVotesBy: [], downVotesBy: [] },
    { id: 'comment-2', content: 'Hai', upVotesBy: ['user-1'], downVotesBy: [] },
  ],
};

describe('threadDetailReducer function', () => {
  it('should return the initial state when given by unknown action', () => {
    const nextState = threadDetailReducer(undefined, { type: 'UNKNOWN' });

    expect(nextState).toEqual(initialState);
  });

  it('should store the thread and reset notFound when given by setThreadDetail action', () => {
    const nextState = threadDetailReducer(
      { thread: null, notFound: true },
      setThreadDetail(thread),
    );

    expect(nextState).toEqual({ thread, notFound: false });
  });

  it('should clear the thread and set notFound when given by setThreadNotFound action', () => {
    const nextState = threadDetailReducer({ thread, notFound: false }, setThreadNotFound());

    expect(nextState).toEqual({ thread: null, notFound: true });
  });

  it('should return the initial state when given by clearThreadDetail action', () => {
    const nextState = threadDetailReducer({ thread, notFound: false }, clearThreadDetail());

    expect(nextState).toEqual(initialState);
  });

  it('should put the new comment at the top when given by addComment action', () => {
    const newComment = { id: 'comment-3', content: 'Baru', upVotesBy: [], downVotesBy: [] };

    const nextState = threadDetailReducer({ thread, notFound: false }, addComment(newComment));

    expect(nextState.thread.comments).toHaveLength(3);
    expect(nextState.thread.comments[0]).toEqual(newComment);
  });

  it('should update the thread votes when given by setDetailThreadVote action', () => {
    const nextState = threadDetailReducer(
      { thread, notFound: false },
      setDetailThreadVote({ userId: 'user-1', voteType: 'up' }),
    );

    expect(nextState.thread.upVotesBy).toEqual(['user-1']);
    expect(nextState.thread.downVotesBy).toEqual([]);
  });

  it('should update only the targeted comment when given by setCommentVote action', () => {
    const nextState = threadDetailReducer(
      { thread, notFound: false },
      setCommentVote({ commentId: 'comment-2', userId: 'user-1', voteType: 'down' }),
    );

    expect(nextState.thread.comments[1].upVotesBy).toEqual([]);
    expect(nextState.thread.comments[1].downVotesBy).toEqual(['user-1']);
    expect(nextState.thread.comments[0]).toEqual(thread.comments[0]);
  });

  it('should keep the state when the comment id is not found', () => {
    const state = { thread, notFound: false };

    const nextState = threadDetailReducer(
      state,
      setCommentVote({ commentId: 'unknown', userId: 'user-1', voteType: 'up' }),
    );

    expect(nextState).toEqual(state);
  });

  it('should keep the state when there is no thread and a vote arrives', () => {
    const nextState = threadDetailReducer(
      initialState,
      setDetailThreadVote({ userId: 'user-1', voteType: 'up' }),
    );

    expect(nextState).toEqual(initialState);
  });
});
