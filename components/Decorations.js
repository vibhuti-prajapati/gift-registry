const ICONS = {
  star: '⭐',
  heart: '💗',
  sparkle: '✨',
  flower: '🌸',
};

/**
 * Renders a handful of absolutely-positioned emoji doodles inside a
 * relatively-positioned parent, to get that "scrapbook margin doodle" feel
 * from the reference design. `items` is an array of { icon, className }.
 */
export default function Decorations({ items = [] }) {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      {items.map((item, i) => (
        <span
          key={i}
          className={`absolute select-none opacity-80 ${item.className || ''}`}
        >
          {ICONS[item.icon] || item.icon}
        </span>
      ))}
    </div>
  );
}
