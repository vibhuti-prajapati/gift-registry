const STEPS = [
  { icon: '👀', title: 'browse', text: 'take a peek at my wishlist below' },
  { icon: '🎁', title: 'pick one', text: "tap \u201cgift this\u201d on whatever speaks to you" },
  { icon: '🛍️', title: 'buy it your way', text: 'use any of the purchase links, or find it yourself' },
  { icon: '🎀', title: "that's it!", text: 'no accounts, no sign-ups — just pure gifting magic' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-4 my-6 md:mx-12">
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <h2 className="font-heading text-3xl text-[#5b4a42]">how it works</h2>
        <p className="text-sm text-[#a08d80]">gifting made simple & sweet 🎀</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {STEPS.map((step) => (
          <div
            key={step.title}
            className="rounded-3xl border border-blush-100 bg-white/70 p-5 text-center shadow-soft"
          >
            <span className="text-3xl">{step.icon}</span>
            <h3 className="mt-2 font-heading text-sm text-[#5b4a42]">{step.title}</h3>
            <p className="mt-1 text-xs text-[#a08d80]">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
