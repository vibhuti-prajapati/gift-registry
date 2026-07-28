'use client';

import { useEffect, useState } from 'react';
import GiftCard from './GiftCard';
import Toast from './Toast';
import { getGifts, reserveGift, unreserveGift, isReservedByMe } from '@/lib/gifts';
import { useGuestAuth } from '@/lib/useGuestAuth';
import { sampleGifts } from '@/data/gifts.sample';

export default function WishlistGrid() {
  const { user, signIn } = useGuestAuth();
  const [gifts, setGifts] = useState(null); // null = loading
  const [myReservations, setMyReservations] = useState({}); // { [giftId]: true }
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let isMounted = true;
    getGifts()
      .then((data) => {
        if (isMounted) setGifts(data);
      })
      .catch(() => {
        // Firestore isn't configured yet (no .env.local) — fall back to
        // sample data so the page still renders something meaningful.
        if (isMounted) setGifts(sampleGifts.map((g, i) => ({ id: `sample-${i}`, ...g })));
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Once we know who's signed in, quietly check which reserved gifts
  // (if any) belong to this guest, so we can show "unreserve" only on
  // those. This never reveals anyone else's reservations.
  useEffect(() => {
    if (!user || !gifts) return;
    let isMounted = true;
    const reservedGifts = gifts.filter((g) => g.reserved);
    Promise.all(
      reservedGifts.map(async (g) => [g.id, await isReservedByMe(g.id, user.uid)])
    ).then((results) => {
      if (!isMounted) return;
      const mine = {};
      results.forEach(([id, isMine]) => {
        if (isMine) mine[id] = true;
      });
      setMyReservations(mine);
    });
    return () => {
      isMounted = false;
    };
  }, [user, gifts]);

  async function handleReserve(giftId) {
    let currentUser = user;
    if (!currentUser) {
      try {
        currentUser = await signIn();
      } catch {
        setToast({ message: 'sign-in was cancelled, try again when ready 💗', tone: 'error' });
        return;
      }
    }
    try {
      await reserveGift(giftId, currentUser.uid);
      setGifts((prev) => prev.map((g) => (g.id === giftId ? { ...g, reserved: true } : g)));
      setMyReservations((prev) => ({ ...prev, [giftId]: true }));
      setToast({ message: 'yay! this gift is reserved for you 🎀', tone: 'success' });
    } catch (err) {
      setToast({ message: err.message || 'something went wrong, try again', tone: 'error' });
      getGifts().then(setGifts).catch(() => {});
    }
  }

  async function handleUnreserve(giftId) {
    if (!user) return;
    try {
      await unreserveGift(giftId, user.uid);
      setGifts((prev) => prev.map((g) => (g.id === giftId ? { ...g, reserved: false } : g)));
      setMyReservations((prev) => {
        const next = { ...prev };
        delete next[giftId];
        return next;
      });
      setToast({ message: 'reservation undone — it\u2019s back on the list 🎀', tone: 'success' });
    } catch (err) {
      setToast({ message: err.message || 'something went wrong, try again', tone: 'error' });
    }
  }

  return (
    <section id="registry" className="mx-4 my-6 md:mx-12">
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <h2 className="font-heading text-3xl text-[#5b4a42]">my wishlist</h2>
        <p className="text-sm text-[#a08d80]">gifts i'd love to receive 💗</p>
        <p className="text-xs text-[#c2b3a8]">
          sign in with Google when you reserve a gift — that way you can undo it later if plans change
        </p>
      </div>

      {gifts === null ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-3xl bg-white/60" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {gifts.map((gift, i) => (
            <GiftCard
              key={gift.id}
              gift={gift}
              index={i}
              isMine={!!myReservations[gift.id]}
              onReserve={handleReserve}
              onUnreserve={handleUnreserve}
            />
          ))}
        </div>
      )}

      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  );
}
