export default function Footer() {
  return (
    <>
      <section
        id="thank-you"
        className="mx-4 mb-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-blush-100 bg-white/70 p-6 shadow-soft md:mx-12 md:flex-row"
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">🐤</span>
          <div>
            <p className="font-heading text-[#5b4a42]">can't find the perfect gift?</p>
            <p className="text-sm text-[#a08d80]">
              a heartfelt message or spending time together means the world to me! 💗
            </p>
          </div>
        </div>
        <a
          href="mailto:you@example.com"
          className="whitespace-nowrap rounded-full border-2 border-blush-300 bg-white px-6 py-3 font-heading text-sm text-blush-500 shadow-cute transition hover:-translate-y-0.5 hover:bg-blush-50"
        >
          ✉️ send a message ▾
        </a>
      </section>

      <footer className="flex items-center justify-center gap-6 border-t border-blush-100 bg-blush-100/40 py-6 text-2xl">
        <span>⭐</span>
        <span>🌸</span>
        <span>💗</span>
        <span>🐰</span>
        <span>🐶</span>
        <span>🐥</span>
        <span>🌸</span>
        <span>✨</span>
      </footer>
    </>
  );
}
