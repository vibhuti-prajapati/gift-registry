'use client';

const LINKS = [
  { href: '#home', label: 'home' },
  { href: '#about', label: 'about me' },
  { href: '#registry', label: 'registry' },
  { href: '#how-it-works', label: 'how it works' },
  { href: '#thank-you', label: 'thank you' },
];

export default function Navbar() {
  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12">
      <span className="font-heading text-lg text-blush-500">🎀</span>

      <nav className="hidden items-center gap-8 rounded-full bg-white/70 px-8 py-3 shadow-soft backdrop-blur md:flex">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-heading text-sm text-[#8a7669] transition hover:text-blush-500"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <span className="text-lg">💗</span>
    </header>
  );
}
