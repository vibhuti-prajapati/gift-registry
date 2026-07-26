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
  title: "My Birthday Registry 🎀",
  description: 'Your gift, my happy! A little wishlist for my birthday.',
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
