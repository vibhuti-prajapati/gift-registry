'use client';
import Image from "next/image";
function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export default function GiftDetailModal({ gift, isMine, isBusy, onClose, onReserve, onUnreserve }) {
  if (!gift) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 p-0 md:items-center md:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-4xl bg-white p-6 shadow-cute animate-popIn md:rounded-4xl"
      >
        <div className="mb-4 flex items-start justify-between">
<div className="relative flex h-24 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-blush-100">            {gift.images?.[0] ? (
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
          </div>
          <button
            onClick={onClose}
            aria-label="close"
            className="rounded-full bg-[#f4ede7] px-3 py-1 text-sm text-[#8a7669]"
          >
            ✕
          </button>
        </div>

        <h2 className="font-heading text-2xl text-[#5b4a42]">{gift.title}</h2>
        <p className="mt-1 font-heading text-lg text-blush-500">{formatPrice(gift.price)}</p>
        {gift.reason && <p className="mt-1 text-sm text-[#a08d80]">{gift.reason}</p>}

        {gift.description && (
          <p className="mt-4 text-sm leading-relaxed text-[#7a6a60]">{gift.description}</p>
        )}

        {gift.features?.length > 0 && (
          <div className="mt-4">
            <h3 className="font-heading text-sm text-[#5b4a42]">features</h3>
            <ul className="mt-2 space-y-1 text-sm text-[#7a6a60]">
              {gift.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="text-blush-400">💗</span> {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {gift.purchaseLinks?.length > 0 && (
          <div className="mt-4">
            <h3 className="font-heading text-sm text-[#5b4a42]">where to buy</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {gift.purchaseLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-yellow-200 hover:border-blue-200 px-3 py-1.5 text-xs bg-yellow-200 text-blue-500 hover:text-blue-500 hover:bg-blue-50"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          {gift.reserved && isMine ? (
            <button
              onClick={onUnreserve}
              disabled={isBusy}
              className="w-full rounded-full border border-blush-200 bg-white py-3 text-center font-heading text-sm text-blush-500 hover:bg-blush-50"
            >
              {isBusy ? 'undoing…' : 'undo reservation'}
            </button>
          ) : (
            <button
              onClick={onReserve}
              disabled={gift.reserved || isBusy}
              className={`w-full rounded-full py-3 text-center font-heading text-sm ${
                gift.reserved
                  ? 'cursor-not-allowed bg-[#f1e9e2] text-[#b3a297]'
                  : 'bg-blush-500 text-white shadow-cute hover:bg-blush-600'
              }`}
            >
              {gift.reserved ? 'already gifted 🎀' : isBusy ? 'reserving…' : 'gift this 🎁'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
