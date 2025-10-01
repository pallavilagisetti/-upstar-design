'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const CONFETTI_COUNT = 150;

export function Confetti() {
  const [isVisible, setIsVisible] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState<JSX.Element[]>([]);

  useEffect(() => {
    // Mount component and start animation
    setIsVisible(true);

    const pieces: JSX.Element[] = [];
    const colors = ['bg-primary', 'bg-accent', 'bg-yellow-400'];

    for (let i = 0; i < CONFETTI_COUNT; i++) {
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const animationName = i % 2 === 0 ? 'animate-confetti-1' : 'animate-confetti-2';
      const animationDelay = `${Math.random() * 1}s`;
      const animationDuration = `${Math.random() * 2.5 + 2}s`;
      const leftPosition = `${Math.random() * 100}vw`;

      pieces.push(
        <div
          key={i}
          className={cn(
            'absolute top-[-20px] w-5 h-5 confetti-star',
            randomColor,
            animationName
          )}
          style={{
            left: leftPosition,
            animationDelay,
            animationDuration,
            animationFillMode: 'forwards',
            opacity: 0,
          }}
        />
      );
    }
    setConfettiPieces(pieces);

    // Hide confetti after animation
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 5000); // Should be longer than any animation duration + delay

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden">
      {confettiPieces}
    </div>
  );
}
