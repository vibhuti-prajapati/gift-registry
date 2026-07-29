import CountdownTimer from './CountdownTimer';
import Decorations from './Decorations';
import ImageOrEmoji from './ImageOrEmoji';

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

        {/* Photo + decorative stickers.
            - Main photo: /public/images/hero-photo.jpg
            - Stickers (optional): /public/images/hero-cake.png,
              hero-duck.png, hero-balloon.png, hero-bunny.png
            Until each file exists, it gracefully shows the matching
            emoji instead — nothing to configure, just drop files in. */}
        <div className="relative flex h-80 items-center justify-center md:h-[26rem]">
          <div className="relative h-64 w-64 overflow-hidden rounded-[2.5rem] border-4 border-white shadow-cute md:h-80 md:w-80">
            <ImageOrEmoji
              src="/images/hero-photo.jpg"
              alt="Me"
              emoji="🧸"
              fill
              className="object-cover"
            />
          </div>

          <div className="absolute right-2 top-0 h-16 w-16 animate-float md:right-6">
            <ImageOrEmoji src="/images/hero-balloon.png" alt="balloon" emoji="🎈" width={64} height={64} className="object-contain" />
          </div>

          <div className="absolute -left-2 top-10 h-16 w-16 md:left-2">
            <ImageOrEmoji src="/images/hero-bunny.png" alt="bunny" emoji="🐰" width={64} height={64} className="object-contain" />
          </div>

          <div className="absolute -bottom-2 right-4 h-16 w-16 md:bottom-2 md:right-10">
            <ImageOrEmoji src="/images/hero-duck.png" alt="duck" emoji="🐥" width={64} height={64} className="object-contain" />
          </div>

          <div className="absolute -bottom-6 left-1/2 h-20 w-20 -translate-x-1/2">
            <ImageOrEmoji src="/images/hero-cake.png" alt="cake" emoji="🎂" width={80} height={80} className="object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
