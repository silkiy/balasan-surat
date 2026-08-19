"use client";

import confetti from "canvas-confetti";

export const triggerHeartConfetti = () => {
  const count = 40;
  const defaults = {
    origin: { y: 0.7 },
    colors: ["#E57373", "#F48FB1", "#FFD54F", "#FF8A65", "#FFFFFF"],
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 45,
    shapes: ["circle"],
  });
  fire(0.2, {
    spread: 60,
    shapes: ["circle"],
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
};

export const triggerRoseRain = () => {
  const end = Date.now() + 1500;
  const colors = ["#b94242", "#e57373", "#f8bbd0", "#d4a373"];

  (function frame() {
    confetti({
      particleCount: 2,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: colors,
    });
    confetti({
      particleCount: 2,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: colors,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
};
