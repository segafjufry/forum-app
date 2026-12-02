/**
 * Skenario pengujian
 *
 * - loadingReducer function
 *   - should return the initial state when given by unknown action
 *   - should increase the counter when given by showLoading action
 *   - should decrease the counter when given by hideLoading action
 *   - should keep counting when several requests run at the same time
 *   - should not let the counter go below zero
 */
import { describe, expect, it } from 'vitest';
import loadingReducer, { hideLoading, showLoading } from './slice';

describe('loadingReducer function', () => {
  it('should return the initial state when given by unknown action', () => {
    const nextState = loadingReducer(undefined, { type: 'UNKNOWN' });

    expect(nextState).toEqual({ count: 0 });
  });

  it('should increase the counter when given by showLoading action', () => {
    const nextState = loadingReducer({ count: 0 }, showLoading());

    expect(nextState).toEqual({ count: 1 });
  });

  it('should decrease the counter when given by hideLoading action', () => {
    const nextState = loadingReducer({ count: 1 }, hideLoading());

    expect(nextState).toEqual({ count: 0 });
  });

  it('should keep counting when several requests run at the same time', () => {
    let state = loadingReducer(undefined, showLoading());
    state = loadingReducer(state, showLoading());
    state = loadingReducer(state, hideLoading());

    expect(state.count).toBe(1);
  });

  it('should not let the counter go below zero', () => {
    const nextState = loadingReducer({ count: 0 }, hideLoading());

    expect(nextState.count).toBe(0);
  });
});
