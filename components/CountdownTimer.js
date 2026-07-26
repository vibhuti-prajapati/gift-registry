'use client';

import { useEffect, useState } from 'react';

function getTimeLeft(targetDate) {
  const diff = +new Date(targetDate) - +new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, done: true };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    done: false,
  };
}

export default function CountdownTimer() {
  const birthday = process.env.NEXT_PUBLIC_BIRTHDAY_DATE || null;
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    if (!birthday) return;
    setTimeLeft(getTimeLeft(birthday));
    const interval = setInterval(() => setTimeLeft(getTimeLeft(birthday)), 60000);
    return () => clearInterval(interval);
  }, [birthday]);

  if (!birthday || !timeLeft) return null;

  if (timeLeft.done) {
    return (
      <p className="font-heading text-lg text-blush-500">🎉 it's my birthday today!</p>
    );
  }

  const boxes = [
    { value: timeLeft.days, label: 'days' },
    { value: timeLeft.hours, label: 'hrs' },
    { value: timeLeft.minutes, label: 'min' },
  ];

  return (
    <div className="flex gap-3">
      {boxes.map((box) => (
        <div
          key={box.label}
          className="flex w-16 flex-col items-center rounded-2xl border border-blush-200 bg-white py-2 shadow-soft"
        >
          <span className="font-heading text-xl text-blush-500">{box.value}</span>
          <span className="text-[11px] text-[#a08d80]">{box.label}</span>
        </div>
      ))}
    </div>
  );
}
