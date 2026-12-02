/**
 * Skenario pengujian
 *
 * - LoginInput component
 *   - should handle email typing correctly
 *   - should handle password typing correctly
 *   - should call login function with the typed email and password when the form is submitted
 *   - should show the error message when the error prop is given
 */
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginInput from './LoginInput';

describe('LoginInput component', () => {
  it('should handle email typing correctly', async () => {
    const user = userEvent.setup();
    render(<LoginInput login={vi.fn()} />);
    const emailInput = screen.getByLabelText('Email');

    await user.type(emailInput, 'budi@example.com');

    expect(emailInput).toHaveValue('budi@example.com');
  });

  it('should handle password typing correctly', async () => {
    const user = userEvent.setup();
    render(<LoginInput login={vi.fn()} />);
    const passwordInput = screen.getByLabelText('Kata sandi');

    await user.type(passwordInput, 'secret123');

    expect(passwordInput).toHaveValue('secret123');
  });

  it('should call login function with the typed email and password when the form is submitted', async () => {
    const login = vi.fn();
    const user = userEvent.setup();
    render(<LoginInput login={login} />);

    await user.type(screen.getByLabelText('Email'), 'budi@example.com');
    await user.type(screen.getByLabelText('Kata sandi'), 'secret123');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(login).toHaveBeenCalledWith({
      email: 'budi@example.com',
      password: 'secret123',
    });
  });

  it('should show the error message when the error prop is given', () => {
    render(<LoginInput login={vi.fn()} error="email or password is wrong" />);

    expect(screen.getByRole('alert')).toHaveTextContent('email or password is wrong');
  });
});
