'use client';

import 'reflect-metadata';
import { useState } from 'react';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { useForm } from 'react-hook-form';
import { LoginDto } from '@/lib/dto/login.dto';

const resolver = classValidatorResolver(LoginDto);

type ApiResponse = {
  success?: boolean;
  message?: string;
  name?: string;
};

export function LoginForm() {
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({ resolver });

  const onValid = async (data: LoginDto) => {
    setMessage('');
    setIsError(false);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok) {
        throw new Error(result.message ?? 'Unable to log in. Try again.');
      }

      setMessage(`Welcome back${result.name ? `, ${result.name}` : ''}.`);
    } catch (error) {
      setIsError(true);
      setMessage(
        error instanceof Error ? error.message : 'Unable to reach the server.',
      );
    }
  };

  return (
    <form className="auth-form" noValidate onSubmit={handleSubmit(onValid)}>
      <div className="field">
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'login-email-error' : undefined}
          {...register('email')}
        />
        {errors.email && <p className="field-error" id="login-email-error">{errors.email.message}</p>}
      </div>
      <div className="field">
        <div className="label-row">
          <label htmlFor="login-password">Password</label>
          <span>Forgot password?</span>
        </div>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'login-password-error' : undefined}
          {...register('password')}
        />
        {errors.password && <p className="field-error" id="login-password-error">{errors.password.message}</p>}
      </div>
      <label className="check-row">
        <input type="checkbox" />
        <span>Keep me logged in on this device</span>
      </label>
      <button className="submit-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in…' : 'Log in'}
      </button>
      {message && <p className={`form-message ${isError ? 'error' : 'success'}`} role="status">{message}</p>}
    </form>
  );
}
