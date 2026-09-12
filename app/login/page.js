'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '../lib/supabase-client';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.push('/dashboard');
  }

  return (
    <main className="min-h-screen bg-canvas flex items-center justify-center px-4">
      <div
        className="w-full max-w-sm rounded-drawer border p-6"
        style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(255,255,255,0.07)' }}
      >
        <h1 className="font-headline text-2xl font-bold text-white mb-1">Welcome back</h1>
        <p className="font-body text-sm text-textMuted mb-6">Sign in to view your scan results.</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="font-code text-xs text-textMuted uppercase tracking-wide">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded-sm border px-3 py-2 font-body text-sm text-white bg-transparent focus:outline-none"
              style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(10,10,12,0.8)' }}
            />
          </div>
          <div>
            <label className="font-code text-xs text-textMuted uppercase tracking-wide">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full rounded-sm border px-3 py-2 font-body text-sm text-white bg-transparent focus:outline-none"
              style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(10,10,12,0.8)' }}
            />
          </div>

          {error && <p className="font-body text-xs text-danger">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="font-headline font-semibold px-4 py-2.5 rounded-sm mt-2 disabled:opacity-60"
            style={{ background: '#38BDF8', color: '#082F49' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="font-body text-xs text-textMuted mt-6 text-center">
          Don&apos;t have an account?{' '}
          <a href="/signup" className="text-primary hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </main>
  );
}
