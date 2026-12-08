/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060e22',
          900: '#0a1730',
          800: '#102246',
          700: '#1a3263',
          600: '#27457f',
        },
        gold: {
          300: '#e6cd8f',
          400: '#d9b665',
          500: '#c9a24b',
          600: '#a8832f',
        },
        ivory: {
          50: '#fdfbf6',
          100: '#f8f4ea',
          200: '#efe8d6',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(10,23,48,0.25)',
        glow: '0 0 0 1px rgba(201,162,75,0.35), 0 18px 50px -18px rgba(201,162,75,0.45)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'slow-zoom': 'slow-zoom 22s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};
