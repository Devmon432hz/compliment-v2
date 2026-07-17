import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function Confetti({ trigger }) {
  useEffect(() => {
    if (trigger) {
      // Confetti burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Second burst from left
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.6 }
        });
      }, 250);

      // Third burst from right
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.6 }
        });
      }, 500);
    }
  }, [trigger]);

  return null;
}
