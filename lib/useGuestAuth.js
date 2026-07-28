'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from './firebase';

export function useGuestAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  async function signIn() {
    if (!auth) throw new Error('Firebase is not configured yet.');
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  }

  async function signOutGuest() {
    if (!auth) return;
    await signOut(auth);
  }

  return { user, loading, signIn, signOutGuest };
}
