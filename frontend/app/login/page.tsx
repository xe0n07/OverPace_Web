import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthVisual } from '@/components/auth/AuthVisual';
import { LoginForm } from '@/components/auth/LoginForm';

export const metadata: Metadata = { title: 'Log in' };

export default function LoginPage() {
  return (
    <main className="auth-layout login-layout">
      <section className="form-panel">
        <div className="form-content">
          <span className="mobile-brand"><i />OverPace</span>
          <h1>Welcome back</h1>
          <p className="intro">Log in to see how today looks.</p>
          <LoginForm />
          <p className="account-link">
            New here? <Link href="/register">Create an account</Link>
          </p>
        </div>
      </section>
      <AuthVisual mode="login" />
    </main>
  );
}
