import CountdownTimer from './CountdownTimer';
import Decorations from './Decorations';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-16 pt-4 md:px-12">
      <Decorations
        items={[
          { icon: 'star', className: 'left-[6%] top-8 text-xl animate-wiggle' },
          { icon: 'sparkle', className: 'left-[14%] top-40 text-lg' },
          { icon: 'star', className: 'right-[8%] top-24 text-lg animate-float' },
        ]}
      />

      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <span className="mb-4 inline-block rounded-full bg-lilac-100 px-4 py-1.5 font-heading text-sm text-lilac-500">
            welcome to my
          </span>
          <h1 className="font-heading text-5xl leading-[1.05] tracking-tight md:text-6xl">
            <span className="text-blush-500">BIRTHDAY</span>
            <br />
            <span className="text-lilac-500">REGISTRY</span>
          </h1>

          <span className="mt-5 inline-block -rotate-1 rounded-full bg-butter-300/70 px-4 py-1.5 font-heading text-sm text-[#7a5a1f]">
            your gift, my happy! 💗
          </span>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#8a7669]">
            Help me celebrate another trip around the sun by gifting
            something from my wishlist!
          </p>

          <a
            href="#registry"
            className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-blush-300 bg-white px-6 py-3 font-heading text-blush-500 shadow-cute transition hover:-translate-y-0.5 hover:bg-blush-50"
          >
            🎀 view my wishlist ▾
          </a>

          <div className="mt-10">
            <CountdownTimer />
          </div>
        </div>

        {/* Illustration placeholder — swap the emoji scene below for real
            artwork by dropping an image into /public/images/hero.png and
            rendering it with next/image instead. */}
        <div className="relative flex h-72 items-center justify-center rounded-4xl bg-white/50 md:h-96">
          <div className="absolute right-6 top-2 animate-float text-5xl">🎈</div>
          <div className="absolute left-4 top-10 text-4xl">🐰</div>
          <div className="text-8xl">🧸</div>
          <div className="absolute bottom-6 right-10 text-5xl">🐥</div>
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-6xl">🎂</div>
        </div>
      </div>
    </section>
  );
}
