
'use client';

import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

type ScoreGaugeProps = {
  score: number; // 0-100
  label: string;
  className?: string;
};

const getProficiencyLabel = (score: number) => {
  if (score > 85) return 'Expert';
  if (score > 70) return 'Proficient';
  if (score > 50) return 'Competent';
  return 'Novice';
};

export function ScoreGauge({ score, label, className }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <p className="text-sm text-center font-semibold text-muted-foreground">{label}</p>
      <div className="relative h-28 w-28 md:h-32 md:w-32">
        <svg className="h-full w-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" stroke="hsl(var(--border))" strokeWidth="10" fill="none" strokeLinecap="round" />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#gauge-gradient)"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 50 50)"
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--accent))" />
              <stop offset="100%" stopColor="hsl(var(--primary))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold font-headline tracking-tighter">{animatedScore}</span>
        </div>
      </div>
      <p className="text-lg text-center font-bold">{getProficiencyLabel(animatedScore)}</p>
    </div>
  );
}
