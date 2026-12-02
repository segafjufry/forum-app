/**
 * Skenario pengujian
 *
 * - authUserReducer function
 *   - should return the initial state when given by unknown action
 *   - should return the user when given by setAuthUser action
 *   - should return null when given by setAuthUser action with null payload
 */
import { describe, expect, it } from 'vitest';
import authUserReducer, { setAuthUser } from './slice';

const fakeUser = {
  id: 'user-1',
  name: 'Budi',
  email: 'budi@example.com',
  avatar: 'https://example.com/budi.png',
};

describe('authUserReducer function', () => {
  it('should return the initial state when given by unknown action', () => {
    const nextState = authUserReducer(undefined, { type: 'UNKNOWN' });

    expect(nextState).toBeNull();
  });

  it('should return the user when given by setAuthUser action', () => {
    const nextState = authUserReducer(null, setAuthUser(fakeUser));

    expect(nextState).toEqual(fakeUser);
  });

  it('should return null when given by setAuthUser action with null payload', () => {
    const nextState = authUserReducer(fakeUser, setAuthUser(null));

    expect(nextState).toBeNull();
  });
});
