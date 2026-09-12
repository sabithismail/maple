'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '../lib/supabase-client';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);
  const router = useRouter();

  async function handleSignup(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.session) {
      router.push('/dashboard');
    } else {
      setCheckEmail(true);
    }
  }

  return (
    <main className="min-h-screen bg-canvas flex items-center justify-center px-4">
      <div
        className="w-full max-w-sm rounded-drawer border p-6"
        style={{ background: 'rgba(18,18,22,0.7)', borderColor: 'rgba(255,255,255,0.07)' }}
      >
        <h1 className="font-headline text-2xl font-bold text-white mb-1">Create your account</h1>
        <p className="font-body text-sm text-textMuted mb-6">Start auditing your codebase for free.</p>

        {checkEmail ? (
          <p className="font-body text-sm text-safe">
            Check your email to confirm your account before signing in.
          </p>
        ) : (
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <div>
              <label className="font-code text-xs text-textMuted uppercase tracking-wide">Full name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="mt-1 w-full rounded-sm border px-3 py-2 font-body text-sm text-white bg-transparent focus:outline-none"
                style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(10,10,12,0.8)' }}
              />
            </div>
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
                minLength={6}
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
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>
        )}

        <p className="font-body text-xs text-textMuted mt-6 text-center">
          Already have an account?{' '}
          <a href="/login" className="text-primary hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </main>
  );
}
