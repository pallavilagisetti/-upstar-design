'use client';

import { createContext, useContext, useState, useEffect, ReactNode, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

function ThemeProviderContent({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const mode = searchParams.get('mode') as Theme | null;
    if (mode && ['light', 'dark'].includes(mode)) {
      setTheme(mode);
      document.documentElement.className = mode;
      localStorage.setItem('upstar-theme', mode);
    } else {
      const storedTheme = localStorage.getItem('upstar-theme') as Theme | null;
      if (storedTheme) {
        setTheme(storedTheme);
        document.documentElement.className = storedTheme;
      } else {
        document.documentElement.className = 'light';
      }
    }
  }, [searchParams]);

  const toggleTheme = () => {
    setTheme(currentTheme => {
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('upstar-theme', newTheme);
      document.documentElement.className = newTheme;
      return newTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={cn(theme, 'min-h-screen w-full bg-background flex flex-col relative overflow-hidden print:bg-white')}>
        {theme === 'dark' && (
          <div className="absolute inset-0 z-0 opacity-60 print:hidden">
            <div className="absolute h-96 w-96 rounded-full bg-primary/50 blur-3xl filter animate-[swirl_20s_ease-in-out_infinite] -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"></div>
            <div className="absolute h-80 w-80 rounded-full bg-accent/50 blur-3xl filter animate-[swirl_25s_ease-in-out_infinite_reverse] translate-x-1/2 translate-y-1/2 bottom-0 right-0"></div>
            <div className="absolute h-64 w-64 rounded-full bg-primary/30 blur-3xl filter animate-[swirl_30s_ease-in-out_infinite] -translate-y-1/4 top-1/4 right-1/4"></div>
            <div className="absolute h-72 w-72 rounded-full bg-accent/30 blur-3xl filter animate-[swirl_35s_ease-in-out_infinite_reverse] -translate-x-1/2 bottom-1/4 left-1/4"></div>
          </div>
        )}
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-background flex flex-col">Loading...</div>}>
      <ThemeProviderContent>{children}</ThemeProviderContent>
    </Suspense>
  );
}
