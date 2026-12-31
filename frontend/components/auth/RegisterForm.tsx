'use client';

import 'reflect-metadata';
import { useState } from 'react';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { useForm } from 'react-hook-form';
import { RegisterDto } from '@/lib/dto/register.dto';

const resolver = classValidatorResolver(RegisterDto);

type ApiResponse = {
  success?: boolean;
  message?: string;
  name?: string;
};

export function RegisterForm() {
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({ resolver });

  const onValid = async (data: RegisterDto) => {
    setMessage('');
    setIsError(false);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok) {
        throw new Error(result.message ?? 'Unable to create your account. Try again.');
      }

      setMessage(`Your OverPace account is ready${result.name ? `, ${result.name}` : ''}.`);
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
        <label htmlFor="register-name">Name</label>
        <input
          id="register-name"
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'register-name-error' : undefined}
          {...register('name')}
        />
        {errors.name && <p className="field-error" id="register-name-error">{errors.name.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="register-email">Email</label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'register-email-error' : undefined}
          {...register('email')}
        />
        {errors.email && <p className="field-error" id="register-email-error">{errors.email.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="register-password">Password</label>
        <input
          id="register-password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'register-password-error' : 'password-hint'}
          {...register('password')}
        />
        {errors.password ? (
          <p className="field-error" id="register-password-error">{errors.password.message}</p>
        ) : (
          <p className="field-hint" id="password-hint">Use at least 8 characters, including a letter and a number.</p>
        )}
      </div>
      <label className="check-row register-check">
        <input type="checkbox" defaultChecked />
        <span>I agree to OverPace’s terms and privacy policy.</span>
      </label>
      <button className="submit-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account…' : 'Create account'}
      </button>
      {message && <p className={`form-message ${isError ? 'error' : 'success'}`} role="status">{message}</p>}
    </form>
  );
}
