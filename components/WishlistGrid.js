'use client';

import { useEffect, useState } from 'react';
import GiftCard from './GiftCard';
import Toast from './Toast';
import { getGifts, reserveGift } from '@/lib/gifts';
import { sampleGifts } from '@/data/gifts.sample';

const RESERVATION_TOKENS_KEY = 'myReservationTokens'; // { [giftId]: token }

function readLocalTokens() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(RESERVATION_TOKENS_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveLocalToken(giftId, token) {
  const tokens = readLocalTokens();
  tokens[giftId] = token;
  localStorage.setItem(RESERVATION_TOKENS_KEY, JSON.stringify(tokens));
}

export default function WishlistGrid() {
  const [gifts, setGifts] = useState(null); // null = loading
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

  async function handleReserve(giftId) {
    try {
      const token = await reserveGift(giftId);
      saveLocalToken(giftId, token);
      setGifts((prev) =>
        prev.map((g) => (g.id === giftId ? { ...g, reserved: true } : g))
      );
      setToast({ message: 'yay! this gift is reserved for me 🎀', tone: 'success' });
    } catch (err) {
      setToast({ message: err.message || 'something went wrong, try again', tone: 'error' });
      // Someone else may have just reserved it — refresh so the UI matches reality.
      getGifts().then(setGifts).catch(() => {});
    }
  }

  return (
    <section id="registry" className="mx-4 my-6 md:mx-12">
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <h2 className="font-heading text-3xl text-[#5b4a42]">my wishlist</h2>
        <p className="text-sm text-[#a08d80]">gifts i'd love to receive 💗</p>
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
            <GiftCard key={gift.id} gift={gift} index={i} onReserve={handleReserve} />
          ))}
        </div>
      )}

      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  );
}
