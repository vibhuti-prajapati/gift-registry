import ImageOrEmoji from './ImageOrEmoji';

// TODO: replace with your real bio + list once you tell me what to write.
const BIO_TEXT = `professional collector of tiny joys ✨ i love creating cute things, or just talking with my favorite people🎀`;

const NOTE_TEXT = `⭐ this little wishlist is just for fun! your kindness, laughter, and time are already the best birthday gifts i could ask for 💕`;
const THINGS_I_LOVE = [
  'making people laugh',
  'cats and puppies ofc',
  'trying new art styles',
  'spicy food 🌶️',
  'music, always',
  'chasing gains at the gym',
  'collapsing after work'
];

export default function AboutMe() {
  return (
    <section
      id="about"
      className="mx-4 my-6 rounded-4xl border-2 border-dashed border-blush-200 bg-white/60 p-8 shadow-soft md:mx-12 md:p-12"
    >
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr_1fr] md:items-start">
        {/* Polaroid photo — /public/images/about-photo.jpg */}
        <div className="relative mx-auto w-56 -rotate-2 rounded-sm bg-white p-3 pb-8 shadow-soft">
          <span className="washi-tape" />
          <div className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded bg-butter-100">
            <ImageOrEmoji
              src="/images/about-photo.jpg"
              alt="Me"
              emoji="🐶"
              fill
              className="object-cover text-6xl"
            />
          </div>
          <span className="absolute -bottom-3 -right-3 text-2xl">💗</span>
        </div>

        {/* Bio text */}
        <div>
          <span className="mb-4 inline-block rounded-full bg-butter-200 px-4 py-1.5 font-heading text-sm text-[#7a5a1f]">
            a little about me 💗
          </span>
          <p className="text-[15px] leading-relaxed text-[#8a7669]">{BIO_TEXT}</p>
          <div className="mt-5 rounded-2xl border-2 border-dashed border-blush-200 bg-blush-50/60 p-4 text-sm text-[#8a7669]">
            {NOTE_TEXT}
          </div>
        </div>

        {/* Things I love sticky note */}
        <div className="relative rotate-1 rounded-2xl bg-lilac-100 p-6 shadow-soft">
          <span className="washi-tape !bg-lilac-300/50" />
          <h3 className="font-heading text-lg text-[#5b4a42]">things i love</h3>
          <ul className="mt-3 space-y-2 text-sm text-[#7a6a60]">
            {THINGS_I_LOVE.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-blush-400">💗</span> {item}
              </li>
            ))}
          </ul>
          <span className="absolute -bottom-3 -right-3 text-2xl">🌸</span>
        </div>
      </div>
    </section>
  );
}
