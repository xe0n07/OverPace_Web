import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthVisual } from '@/components/auth/AuthVisual';
import { RegisterForm } from '@/components/auth/RegisterForm';

export const metadata: Metadata = { title: 'Create your account' };

export default function RegisterPage() {
  return (
    <main className="auth-layout register-layout">
      <AuthVisual mode="register" />
      <section className="form-panel">
        <div className="form-content">
          <span className="mobile-brand"><i />OverPace</span>
          <h1>Create your account</h1>
          <p className="intro">A clearer plan starts here.</p>
          <RegisterForm />
          <p className="account-link">
            Already have an account? <Link href="/login">Log in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
