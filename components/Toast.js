'use client';

export default function Toast({ message, tone = 'success', onClose }) {
  if (!message) return null;

  const toneClasses =
    tone === 'error'
      ? 'bg-blush-500 text-white'
      : 'bg-sage-300 text-[#2f5c33]';

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-popIn">
      <div className={`flex items-center gap-3 rounded-full px-5 py-3 shadow-cute ${toneClasses}`}>
        <span className="text-sm font-medium">{message}</span>
        <button onClick={onClose} aria-label="dismiss" className="text-xs opacity-80">
          ✕
        </button>
      </div>
    </div>
  );
}
