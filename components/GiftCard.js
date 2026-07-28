'use client';

import { useState } from 'react';
import Image from 'next/image';

const CARD_ACCENTS = ['bg-blush-100', 'bg-butter-200', 'bg-lilac-200'];

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export default function GiftCard({ gift, index, isMine, onReserve, onUnreserve, onOpenDetails }) {
  const [isBusy, setIsBusy] = useState(false);
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

  async function handleReserveClick(e) {
    e.stopPropagation(); // don't also open the details modal
    if (gift.reserved || isBusy) return;
    setIsBusy(true);
    await onReserve(gift.id);
    setIsBusy(false);
  }

  async function handleUnreserveClick(e) {
    e.stopPropagation();
    if (isBusy) return;
    setIsBusy(true);
    await onUnreserve(gift.id);
    setIsBusy(false);
  }

  return (
    <div
      onClick={onOpenDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpenDetails()}
      className="flex cursor-pointer flex-col rounded-3xl border border-blush-100 bg-white p-4 shadow-soft transition hover:-translate-y-1 hover:shadow-cute"
    >
      <div className={`relative mb-3 flex h-36 items-center justify-center overflow-hidden rounded-2xl ${accent}`}>
        {gift.images?.[0] ? (
          <Image
            src={gift.images[0]}
            alt={gift.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 20vw"
          />
        ) : (
          <span className="text-4xl">🎁</span>
        )}

        {gift.reserved && (
          <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-blush-500 shadow-soft">
            {isMine ? 'reserved by you 🎀' : 'reserved 🎀'}
          </span>
        )}
      </div>

      <h3 className="font-heading text-[15px] leading-tight text-[#5b4a42]">
        {gift.title} <span className="text-xs">🎀</span>
      </h3>
      <p className="mt-1 font-heading text-sm text-blush-500">{formatPrice(gift.price)}</p>
      <p className="mt-1 text-xs leading-relaxed text-[#a08d80]">{gift.reason}</p>

      {gift.reserved && isMine ? (
        <button
          onClick={handleUnreserveClick}
          disabled={isBusy}
          className="mt-4 w-full rounded-full border border-blush-200 bg-white py-2 text-center font-heading text-sm text-blush-500 transition hover:bg-blush-50"
        >
          {isBusy ? 'undoing…' : 'undo reservation'}
        </button>
      ) : (
        <button
          onClick={handleReserveClick}
          disabled={gift.reserved || isBusy}
          className={`mt-4 w-full rounded-full py-2 text-center font-heading text-sm transition
            ${
              gift.reserved
                ? 'cursor-not-allowed bg-[#f1e9e2] text-[#b3a297]'
                : 'bg-blush-100 text-blush-600 hover:bg-blush-200'
            }`}
        >
          {gift.reserved ? 'already gifted 🎀' : isBusy ? 'reserving…' : 'gift this 🎁'}
        </button>
      )}
    </div>
  );
}
