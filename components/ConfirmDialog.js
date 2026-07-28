'use client';

export default function ConfirmDialog({ open, title, message, confirmLabel = 'yes', cancelLabel = 'cancel', onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 px-6"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xs animate-popIn rounded-3xl bg-white p-6 text-center shadow-cute"
      >
        <p className="font-heading text-lg text-[#5b4a42]">{title}</p>
        {message && <p className="mt-2 text-sm text-[#a08d80]">{message}</p>}

        <div className="mt-5 flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 rounded-full border border-blush-200 py-2 text-sm text-[#8a7669]"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-full bg-blush-500 py-2 text-sm font-heading text-white shadow-cute hover:bg-blush-600"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
