import { Baloo_2, Quicksand } from 'next/font/google';
import './globals.css';

const baloo = Baloo_2({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-baloo',
});

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-quicksand',
});

export const metadata = {
  // TODO: replace with your real deployed URL once you have one (e.g.
  // https://my-birthday-registry.vercel.app) — this is what lets the
  // og:image resolve to an absolute URL when shared.
  metadataBase: new URL('https://vibhuti-birthday-gift-registry.vercel.app/#registry'),
  title: {
    default: 'My Birthday Registry 🎀',
    template: '%s · My Birthday Registry',
  },
  description: '🥹 gifts = happy me! Reserve something from my birthday wishlist 💗',
  openGraph: {
    title: 'My Birthday Registry 🎀',
    description: '🥹 gifts = happy me! Reserve something from my birthday wishlist 💗',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'My Birthday Registry 🎀',
    description: '🥹 gifts = happy me! Reserve something from my birthday wishlist 💗',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${baloo.variable} ${quicksand.variable}`}>
      <body className="font-body bg-cream text-[#5b4a42] antialiased">
        {children}
      </body>
    </html>
  );
}
