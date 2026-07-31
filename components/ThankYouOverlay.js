'use client';

export default function ThankYouOverlay({ open, giftTitle, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/30 px-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm animate-popIn rounded-4xl bg-white p-8 text-center shadow-cute"
      >
        <span className="text-5xl">🎉</span>
        <h2 className="mt-3 font-heading text-2xl text-[#5b4a42]">yay, thank you!</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#a08d80]">
          {giftTitle ? (
            <>you've reserved <span className="font-medium text-[#8a7669]">{giftTitle}</span> — </>
          ) : null}
          thank you for making my birthday special 💗
        </p>
        <button
          onClick={onClose}
          className="mt-6 w-full rounded-full bg-blush-500 py-3 font-heading text-sm text-white shadow-cute hover:bg-blush-600"
        >
          back to the wishlist
        </button>
      </div>
    </div>
  );
}
