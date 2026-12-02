/**
 * Skenario pengujian
 *
 * - asyncPreloadProcess thunk
 *   - should dispatch setAuthUser and setIsPreload(false) when fetching the profile succeeds
 *   - should dispatch setAuthUser(null) and setIsPreload(false) when fetching fails
 */
import {
  afterEach, describe, expect, it, vi,
} from 'vitest';
import api from '../../api/api';
import { setAuthUser } from '../authUser/slice';
import { setIsPreload } from './slice';
import asyncPreloadProcess from './thunk';

const fakeAuthUser = {
  id: 'user-1',
  name: 'Budi',
  email: 'budi@example.com',
  avatar: 'https://example.com/budi.png',
};

describe('asyncPreloadProcess thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should dispatch setAuthUser and setIsPreload(false) when fetching the profile succeeds', async () => {
    vi.spyOn(api, 'getOwnProfile').mockResolvedValue(fakeAuthUser);
    const dispatch = vi.fn();

    await asyncPreloadProcess()(dispatch);

    expect(dispatch).toHaveBeenCalledWith(setAuthUser(fakeAuthUser));
    expect(dispatch).toHaveBeenCalledWith(setIsPreload(false));
  });

  it('should dispatch setAuthUser(null) and setIsPreload(false) when fetching fails', async () => {
    vi.spyOn(api, 'getOwnProfile').mockRejectedValue(new Error('Missing authentication'));
    const dispatch = vi.fn();

    await asyncPreloadProcess()(dispatch);

    expect(dispatch).toHaveBeenCalledWith(setAuthUser(null));
    expect(dispatch).toHaveBeenCalledWith(setIsPreload(false));
  });
});
