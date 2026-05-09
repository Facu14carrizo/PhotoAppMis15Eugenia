/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          DEFAULT: '#ff69b4',
          hot: '#ff1493',
          soft: '#fff0f5',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          DEFAULT: '#D4AF37',
          bright: '#FFD700',
          rose: '#B76E79',
        },
        midnight: {
          DEFAULT: '#0f050a', // Dark pink-ish black
          light: '#1a0a14',
          dark: '#000000',
        }
      }
    },
  },
  plugins: [],
};
