// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Jost', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
      colors: {
        brand: {
          bg: '#0a0a0a',
          surface: '#0d0d0d',
          accent: '#a0a0a0',
        },
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceSlow: {
          '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
          '50%': { transform: 'translateX(-50%) translateY(-8px)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in-delay-1': 'fadeIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both',
        'fade-in-delay-2': 'fadeIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both',
        'fade-in-delay-3': 'fadeIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both',
        'fade-in-delay-4': 'fadeIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both',
        'bounce-slow': 'bounceSlow 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
