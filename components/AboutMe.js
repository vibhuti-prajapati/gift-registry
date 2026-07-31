import ImageOrEmoji from './ImageOrEmoji';
import Stack from './Stack';
// TODO: replace with your real bio + list once you tell me what to write.
const BIO_TEXT = `professional collector of tiny joys ✨ i love creating cute things, or just talking with my favorite people🎀`;

const NOTE_TEXT = `⭐ this little wishlist is just for fun! your kindness, laughter, and time are already the best birthday gifts i could ask for 💕`;
const THINGS_I_LOVE = [
  'making people laugh',
  'cats and puppies ofc',
  'trying new art styles',
  'spicy food 🌶️',
  'music, always',
  'collapsing after work',
];


const ABOUT_PHOTOS = [
  { src: '/images/about-photo.jpg', emoji: '💗' },
  { src: '/images/about-photo (1).jpg', emoji: '🐶' },
  { src: '/images/about-photo (2).jpg', emoji: '🎨' },
  { src: '/images/about-photo (3).jpg', emoji: '🐰' },
  { src: '/images/about-photo (4).jpg', emoji: '🎤' },
  { src: '/images/about-photo (5).jpg', emoji: '🐥' },
  { src: '/images/about-photo (6).jpg', emoji: '⭐' },

];

export default function AboutMe() {
  return (
    <section
      id="about"
      className="mx-4 my-6 rounded-4xl border-2 border-dashed border-blush-200 bg-white/60 p-8 shadow-soft md:mx-12 md:p-12"
    >
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr_1fr] md:items-start">
        <div className="relative mx-auto w-56 -rotate-2 rounded-sm bg-white p-3 pb-8 shadow-soft">
          <span className="washi-tape" />
          <div className="relative h-52 w-full overflow-hidden rounded bg-butter-100">
            <Stack
              randomRotation
              sendToBackOnClick
              sensitivity={150}
              cards={ABOUT_PHOTOS.map((photo, i) => (
                <ImageOrEmoji
                  key={photo.src}
                  src={photo.src}
                  alt={`Me ${i + 1}`}
                  emoji={photo.emoji}
                  fill
                  className="object-cover"
                />
              ))}
            />
          </div>
          <span className="absolute -bottom-3 -right-3 text-2xl">💗</span>

          {/* Cute nudge so people realize the stack is draggable */}
          <div className="absolute -right-8 top-8 z-10 flex flex-col items-center gap-0.5 animate-swipeHint">
            <span className="rounded-full bg-blush-500 px-2.5 py-1 text-[11px] font-heading text-white shadow-soft">
              drag me!
            </span>
            <span className="text-lg">👈</span>
          </div>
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
