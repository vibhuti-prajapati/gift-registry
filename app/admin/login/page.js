'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider, isAdminEmail } from '@/lib/firebase';

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSignIn() {
    setError('');
    if (!auth) {
      setError('Firebase is not configured yet — check your .env.local file and restart the dev server.');
      return;
    }
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!isAdminEmail(result.user.email)) {
        await signOut(auth);
        setError("That account isn't on the admin list for this registry.");
        return;
      }
      router.push('/admin');
    } catch (err) {
      setError('Sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-6">
      <div className="w-full max-w-sm rounded-4xl border border-blush-100 bg-white/80 p-8 text-center shadow-soft">
        <span className="text-4xl">🎀</span>
        <h1 className="mt-3 font-heading text-2xl text-[#5b4a42]">admin login</h1>
        <p className="mt-2 text-sm text-[#a08d80]">
          sign in to manage your registry
        </p>

        <button
          onClick={handleSignIn}
          disabled={loading}
          className="mt-6 w-full rounded-full border-2 border-blush-300 bg-white py-3 font-heading text-sm text-blush-500 shadow-cute transition hover:bg-blush-50"
        >
          {loading ? 'signing in…' : 'sign in with google'}
        </button>

        {error && <p className="mt-4 text-sm text-blush-600">{error}</p>}
      </div>
    </main>
  );
}
