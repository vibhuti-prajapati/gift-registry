'use client';

import { useEffect, useMemo, useState } from 'react';
import GiftCard from './GiftCard';
import GiftDetailModal from './GiftDetailModal';
import FilterSortBar from './FilterSortBar';
import Toast from './Toast';
import ThankYouOverlay from './ThankYouOverlay';
import { getGifts, reserveGift, unreserveGift, isReservedByMe } from '@/lib/gifts';
import { useGuestAuth } from '@/lib/useGuestAuth';
import { fireConfetti } from '@/lib/confetti';
import { sampleGifts } from '@/data/gifts.sample';

export default function WishlistGrid() {
  const { user, signIn } = useGuestAuth();
  const [gifts, setGifts] = useState(null); // null = loading
  const [myReservations, setMyReservations] = useState({}); // { [giftId]: true }
  const [toast, setToast] = useState(null);
  const [selectedGiftId, setSelectedGiftId] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [thankYouGift, setThankYouGift] = useState(null); // gift title, or null when closed

  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('priority');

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

  const categories = useMemo(() => {
    if (!gifts) return [];
    return [...new Set(gifts.map((g) => g.category).filter(Boolean))].sort();
  }, [gifts]);

  const visibleGifts = useMemo(() => {
    if (!gifts) return [];
    let list = gifts;

    if (category !== 'all') list = list.filter((g) => g.category === category);
    if (status === 'available') list = list.filter((g) => !g.reserved);
    if (status === 'reserved') list = list.filter((g) => g.reserved);

    list = [...list];
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
    else list.sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));

    return list;
  }, [gifts, category, status, sort]);

  const selectedGift = gifts?.find((g) => g.id === selectedGiftId) || null;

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
    setIsBusy(true);
    try {
      await reserveGift(giftId, currentUser.uid);
      const reservedGift = gifts.find((g) => g.id === giftId);
      setGifts((prev) => prev.map((g) => (g.id === giftId ? { ...g, reserved: true } : g)));
      setMyReservations((prev) => ({ ...prev, [giftId]: true }));
      setSelectedGiftId(null); // close the details modal so the thank-you moment isn't stacked underneath it
      fireConfetti();
      setThankYouGift(reservedGift?.title || null);
    } catch (err) {
      setToast({ message: err.message || 'something went wrong, try again', tone: 'error' });
      getGifts().then(setGifts).catch(() => {});
    } finally {
      setIsBusy(false);
    }
  }

  async function handleUnreserve(giftId) {
    if (!user) return;
    setIsBusy(true);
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
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <section id="registry" className="mx-4 my-6 md:mx-12">
      <div className="mb-6 flex flex-col items-center gap-2 text-center">
        <h2 className="font-heading text-3xl text-[#5b4a42]">my wishlist</h2>
        <p className="text-sm text-[#a08d80]">gifts i'd love to receive 💗</p>
        <p className="text-xs text-[#c2b3a8]">
          tap a gift to see details, or sign in with Google when you reserve one so you can undo it later
        </p>
      </div>

      {gifts !== null && (
        <FilterSortBar
          categories={categories}
          category={category}
          onCategoryChange={setCategory}
          status={status}
          onStatusChange={setStatus}
          sort={sort}
          onSortChange={setSort}
        />
      )}

      {gifts === null ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-3xl bg-white/60" />
          ))}
        </div>
      ) : visibleGifts.length === 0 ? (
        <p className="py-10 text-center text-sm text-[#a08d80]">
          no gifts match those filters — try a different combination 🎀
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {visibleGifts.map((gift, i) => (
            <GiftCard
              key={gift.id}
              gift={gift}
              index={i}
              isMine={!!myReservations[gift.id]}
              onReserve={handleReserve}
              onUnreserve={handleUnreserve}
              onOpenDetails={() => setSelectedGiftId(gift.id)}
            />
          ))}
        </div>
      )}

      <GiftDetailModal
        gift={selectedGift}
        isMine={!!myReservations[selectedGiftId]}
        isBusy={isBusy}
        onClose={() => setSelectedGiftId(null)}
        onReserve={() => handleReserve(selectedGiftId)}
        onUnreserve={() => handleUnreserve(selectedGiftId)}
      />

      <ThankYouOverlay
        open={!!thankYouGift}
        giftTitle={thankYouGift}
        onClose={() => setThankYouGift(null)}
      />

      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  );
}
