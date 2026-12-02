/**
 * Skenario pengujian
 *
 * - asyncSetAuthUser thunk
 *   - should store the token and dispatch setAuthUser when login succeeds
 *   - should hide the loading and throw the error when login fails
 *
 * - asyncRegisterUser thunk
 *   - should call the register API and toggle the loading when register succeeds
 *   - should hide the loading and throw the error when register fails
 *
 * - asyncUnsetAuthUser thunk
 *   - should dispatch setAuthUser(null) and remove the token
 */
import {
  afterEach, describe, expect, it, vi,
} from 'vitest';
import api from '../../api/api';
import { hideLoading, showLoading } from '../loading/slice';
import { setAuthUser } from './slice';
import { asyncRegisterUser, asyncSetAuthUser, asyncUnsetAuthUser } from './thunk';

const fakeAuthUser = {
  id: 'user-1',
  name: 'Budi',
  email: 'budi@example.com',
  avatar: 'https://example.com/budi.png',
};

describe('asyncSetAuthUser thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should store the token and dispatch setAuthUser when login succeeds', async () => {
    vi.spyOn(api, 'login').mockResolvedValue('fake-token');
    const putAccessToken = vi.spyOn(api, 'putAccessToken').mockImplementation(() => {});
    vi.spyOn(api, 'getOwnProfile').mockResolvedValue(fakeAuthUser);
    const dispatch = vi.fn();

    await asyncSetAuthUser({ email: 'budi@example.com', password: 'secret' })(dispatch);

    expect(putAccessToken).toHaveBeenCalledWith('fake-token');
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(setAuthUser(fakeAuthUser));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });

  it('should hide the loading and throw the error when login fails', async () => {
    vi.spyOn(api, 'login').mockRejectedValue(new Error('email or password is wrong'));
    const dispatch = vi.fn();

    await expect(
      asyncSetAuthUser({ email: 'budi@example.com', password: 'wrong' })(dispatch),
    ).rejects.toThrow('email or password is wrong');

    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
    expect(dispatch).not.toHaveBeenCalledWith(setAuthUser(fakeAuthUser));
  });
});

describe('asyncRegisterUser thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should call the register API and toggle the loading when register succeeds', async () => {
    const register = vi.spyOn(api, 'register').mockResolvedValue(fakeAuthUser);
    const dispatch = vi.fn();
    const form = { name: 'Budi', email: 'budi@example.com', password: 'secret' };

    await asyncRegisterUser(form)(dispatch);

    expect(register).toHaveBeenCalledWith(form);
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });

  it('should hide the loading and throw the error when register fails', async () => {
    vi.spyOn(api, 'register').mockRejectedValue(new Error('email is already taken'));
    const dispatch = vi.fn();

    await expect(
      asyncRegisterUser({ name: 'Budi', email: 'budi@example.com', password: 'secret' })(dispatch),
    ).rejects.toThrow('email is already taken');

    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });
});

describe('asyncUnsetAuthUser thunk', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should dispatch setAuthUser(null) and remove the token', () => {
    const removeAccessToken = vi.spyOn(api, 'removeAccessToken').mockImplementation(() => {});
    const dispatch = vi.fn();

    asyncUnsetAuthUser()(dispatch);

    expect(dispatch).toHaveBeenCalledWith(setAuthUser(null));
    expect(removeAccessToken).toHaveBeenCalled();
  });
});
