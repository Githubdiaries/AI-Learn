'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

const Confetti = ({ trigger = false }) => {
  useEffect(() => {
    if (trigger) {
      const duration = 3000;
      const end = Date.now() + duration;

      const colors = ['#bb0000', '#ffffff', '#00bb00', '#ffbb00', '#bb00ff'];

      (function frame() {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
  }, [trigger]);

  return null;
};

export default Confetti;