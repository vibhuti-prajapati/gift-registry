'use client';


export async function fireConfetti() {
  if (typeof window === 'undefined') return;
  const { default: confetti } = await import('canvas-confetti');
  const colors = ['#F4657F', '#AB93EA', '#F9D77E', '#FFC4D0'];

  confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 }, colors });
  confetti({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0, y: 0.7 }, colors });
  confetti({ particleCount: 50, angle: 120, spread: 55, origin: { x: 1, y: 0.7 }, colors });
}
