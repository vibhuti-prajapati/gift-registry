'use client';

import { useState } from 'react';
import Image from 'next/image';

/**
 * Renders <src> if it loads; otherwise falls back to the given emoji.
 * This lets us wire up real image slots throughout the site before the
 * actual image files exist — nothing breaks, it just shows a friendly
 * placeholder until you drop a file into /public/images.
 */
export default function ImageOrEmoji({ src, alt, emoji, fill, width, height, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return <span className={className} style={{ fontSize: width ? width * 0.6 : undefined }}>{emoji}</span>;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
