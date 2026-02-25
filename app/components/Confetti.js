'use client';
import { useEffect } from 'react';

export default function Confetti({ trigger }) {
  useEffect(() => {
    if (!trigger) return;
    import('canvas-confetti').then(({ default: confetti }) => {
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
    });
  }, [trigger]);
  return null;
}
