
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Inter', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'scroll-up': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' },
        },
        'fade-in-off': {
          from: { opacity: '0' },
          to: { opacity: '0.6' },
        },
        spinGrid: {
            "0%": { transform: "perspective(800px) rotateX(60deg) rotateZ(0deg)" },
            "100%": { transform: "perspective(800px) rotateX(60deg) rotateZ(360deg)" },
        },
        swirl: {
          '0%': { transform: 'translate(-50%, -50%) rotate(0deg) scale(1)', opacity: '0.5' },
          '25%': { transform: 'translate(-20%, -60%) rotate(90deg) scale(1.1)', opacity: '0.7' },
          '50%': { transform: 'translate(0, 0) rotate(180deg) scale(1)', opacity: '0.6' },
          '75%': { transform: 'translate(-60%, 20%) rotate(270deg) scale(0.9)', opacity: '0.8' },
          '100%': { transform: 'translate(-50%, -50%) rotate(360deg) scale(1)', opacity: '0.5' },
        },
        'slide-up-and-fade-in': {
          from: {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'pulsate-bg': {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.8' },
        },
        'orbit': {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '0.1' },
          '25%': { transform: 'translate(100px, 50px) scale(1.1)', opacity: '0.3' },
          '50%': { transform: 'translate(0px, 100px) scale(0.9)', opacity: '0.4' },
          '75%': { transform: 'translate(-100px, 50px) scale(1.2)', opacity: '0.2' },
          '100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.1' },
        },
        'pulse-slow': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.1' },
          '50%': { transform: 'scale(1.3)', opacity: '0.7' },
        },
         'pulse-slower': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.2' },
          '50%': { transform: 'scale(1.3)', opacity: '0.8' },
        },
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(24px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'confetti-1': {
          '0%': {
            opacity: '1',
            transform: 'translateY(0) rotate(0deg)',
          },
          '100%': {
            opacity: '0',
            transform: 'translateY(100vh) rotate(360deg)',
          },
        },
        'confetti-2': {
          '0%': {
            opacity: '1',
            transform: 'translateY(0) rotate(0deg)',
          },
          '100%': {
            opacity: '0',
            transform: 'translateY(100vh) rotate(-360deg)',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'scroll-up': 'scroll-up 60s linear infinite',
        'fade-in-off': 'fade-in-off 1.5s ease-out forwards',
        swirl: 'swirl 20s ease-in-out infinite alternate',
        spinGrid: "spinGrid 40s linear infinite",
        'slide-up-and-fade-in': 'slide-up-and-fade-in 0.5s ease-out',
        'pulsate-bg': 'pulsate-bg 10s ease-in-out infinite',
        'orbit': 'orbit 30s linear infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        'pulse-slower': 'pulse-slower 5s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
        'confetti-1': 'confetti-1 linear forwards',
        'confetti-2': 'confetti-2 linear forwards',
      },
      animationDelay: {
        '100': '100ms',
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
        '500': '500ms',
        '600': '600ms',
        '700': '700ms',
      },
      backdropBlur: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      }
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
