/**
 * Skenario pengujian
 *
 * - threadsReducer function
 *   - should return the initial state when given by unknown action
 *   - should return the threads when given by setThreads action
 *   - should add the user to upVotesBy when given by setThreadVote action with up
 *   - should add the user to downVotesBy when given by setThreadVote action with down
 *   - should move the user from upVotesBy to downVotesBy when the vote changes
 *   - should remove the user from both lists when given by setThreadVote with neutral
 *   - should return the same threads when the thread id is not found
 */
import { describe, expect, it } from 'vitest';
import threadsReducer, { setThreads, setThreadVote } from './slice';

const threads = [
  { id: 'thread-1', upVotesBy: [], downVotesBy: [] },
  { id: 'thread-2', upVotesBy: ['user-1'], downVotesBy: [] },
];

describe('threadsReducer function', () => {
  it('should return the initial state when given by unknown action', () => {
    const nextState = threadsReducer(undefined, { type: 'UNKNOWN' });

    expect(nextState).toEqual([]);
  });

  it('should return the threads when given by setThreads action', () => {
    const nextState = threadsReducer([], setThreads(threads));

    expect(nextState).toEqual(threads);
  });

  it('should add the user to upVotesBy when given by setThreadVote action with up', () => {
    const action = setThreadVote({ threadId: 'thread-1', userId: 'user-1', voteType: 'up' });

    const nextState = threadsReducer(threads, action);

    expect(nextState[0].upVotesBy).toEqual(['user-1']);
    expect(nextState[0].downVotesBy).toEqual([]);
    expect(nextState[1]).toEqual(threads[1]);
  });

  it('should add the user to downVotesBy when given by setThreadVote action with down', () => {
    const action = setThreadVote({ threadId: 'thread-1', userId: 'user-1', voteType: 'down' });

    const nextState = threadsReducer(threads, action);

    expect(nextState[0].upVotesBy).toEqual([]);
    expect(nextState[0].downVotesBy).toEqual(['user-1']);
  });

  it('should move the user from upVotesBy to downVotesBy when the vote changes', () => {
    const action = setThreadVote({ threadId: 'thread-2', userId: 'user-1', voteType: 'down' });

    const nextState = threadsReducer(threads, action);

    expect(nextState[1].upVotesBy).toEqual([]);
    expect(nextState[1].downVotesBy).toEqual(['user-1']);
  });

  it('should remove the user from both lists when given by setThreadVote with neutral', () => {
    const action = setThreadVote({ threadId: 'thread-2', userId: 'user-1', voteType: 'neutral' });

    const nextState = threadsReducer(threads, action);

    expect(nextState[1].upVotesBy).toEqual([]);
    expect(nextState[1].downVotesBy).toEqual([]);
  });

  it('should return the same threads when the thread id is not found', () => {
    const action = setThreadVote({ threadId: 'unknown', userId: 'user-1', voteType: 'up' });

    const nextState = threadsReducer(threads, action);

    expect(nextState).toEqual(threads);
  });
});
