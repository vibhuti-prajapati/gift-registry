'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, isAdminEmail } from '@/lib/firebase';
import {
  getGifts,
  addGift,
  updateGift,
  deleteGift,
  adminUnreserveGift,
} from '@/lib/gifts';
import GiftForm from '@/components/admin/GiftForm';
import ConfirmDialog from '@/components/ConfirmDialog';

export default function AdminDashboard() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState(null);
  const [gifts, setGifts] = useState([]);
  const [editingGift, setEditingGift] = useState(null); // null = not editing, 'new' = adding
  const [loadError, setLoadError] = useState('');
  const [confirmingSignOut, setConfirmingSignOut] = useState(false);

  useEffect(() => {
    if (!auth) {
      setCheckingAuth(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser || !isAdminEmail(firebaseUser.email)) {
        router.replace('/admin/login');
        return;
      }
      setUser(firebaseUser);
      setCheckingAuth(false);
    });
    return unsubscribe;
  }, [router]);

  useEffect(() => {
    if (!user) return;
    refreshGifts();
  }, [user]);

  async function refreshGifts() {
    try {
      setGifts(await getGifts());
    } catch (err) {
      setLoadError('Could not load gifts. Have you set up Firestore + .env.local yet?');
    }
  }

  async function handleSave(giftData) {
    if (editingGift === 'new') {
      await addGift(giftData);
    } else {
      await updateGift(editingGift.id, giftData);
    }
    setEditingGift(null);
    refreshGifts();
  }

  async function handleDelete(giftId) {
    if (!confirm('Delete this gift permanently?')) return;
    await deleteGift(giftId);
    refreshGifts();
  }

  async function handleUnreserve(giftId) {
    await adminUnreserveGift(giftId);
    refreshGifts();
  }

  if (checkingAuth) {
    return <p className="p-10 text-center text-sm text-[#a08d80]">checking login…</p>;
  }

  if (!auth) {
    return (
      <p className="p-10 text-center text-sm text-blush-600">
        Firebase isn't configured yet — fill in .env.local (see .env.local.example)
        and restart the dev server.
      </p>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-heading text-2xl text-[#5b4a42]">🎀 admin dashboard</h1>
        <button
          onClick={() => setConfirmingSignOut(true)}
          className="rounded-full border border-blush-200 px-4 py-2 text-sm text-[#8a7669]"
        >
          sign out
        </button>
      </div>

      <ConfirmDialog
        open={confirmingSignOut}
        title="sign out of admin?"
        message="you'll need to sign back in to manage the registry."
        confirmLabel="sign out"
        onCancel={() => setConfirmingSignOut(false)}
        onConfirm={() => {
          setConfirmingSignOut(false);
          signOut(auth).then(() => router.push('/admin/login'));
        }}
      />


      {loadError && <p className="mb-4 text-sm text-blush-600">{loadError}</p>}

      {editingGift ? (
        <div className="mb-8">
          <GiftForm
            initialGift={editingGift === 'new' ? null : editingGift}
            onSubmit={handleSave}
            onCancel={() => setEditingGift(null)}
          />
        </div>
      ) : (
        <button
          onClick={() => setEditingGift('new')}
          className="mb-8 rounded-full bg-blush-500 px-5 py-2 font-heading text-sm text-white shadow-cute hover:bg-blush-600"
        >
          + add a gift
        </button>
      )}

      <div className="space-y-3">
        {gifts.map((gift) => (
          <div
            key={gift.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blush-100 bg-white p-4 shadow-soft"
          >
            <div>
              <p className="font-heading text-[#5b4a42]">
                {gift.title}{' '}
                {gift.reserved && (
                  <span className="ml-2 rounded-full bg-blush-100 px-2 py-0.5 text-xs text-blush-600">
                    reserved
                  </span>
                )}
              </p>
              <p className="text-xs text-[#a08d80]">₹{gift.price} · priority {gift.priority}</p>
            </div>
            <div className="flex gap-2">
              {gift.reserved && (
                <button
                  onClick={() => handleUnreserve(gift.id)}
                  className="rounded-full border border-blush-200 px-3 py-1.5 text-xs text-[#8a7669]"
                >
                  unreserve
                </button>
              )}
              <button
                onClick={() => setEditingGift(gift)}
                className="rounded-full border border-blush-200 px-3 py-1.5 text-xs text-[#8a7669]"
              >
                edit
              </button>
              <button
                onClick={() => handleDelete(gift.id)}
                className="rounded-full border border-blush-200 px-3 py-1.5 text-xs text-blush-600"
              >
                delete
              </button>
            </div>
          </div>
        ))}
        {gifts.length === 0 && !loadError && (
          <p className="text-sm text-[#a08d80]">No gifts yet — add your first one above 🎁</p>
        )}
      </div>
    </main>
  );
}
