/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f0f3ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#3730a3',
          800: '#1e1b4b',
          900: '#0a0e2a',
          950: '#050714',
        },
        'purple-accent': '#0A2A5E',
        'purple-light': '#7A9ACF',
        'purple-dark': '#001A35',
        'orange-primary': '#D4A017',
        'orange-hover': '#A67C00',
        'orange-light': '#F2C94C',
        gold: {
          50: '#fdf8e7', 100: '#f9ecc0', 200: '#f2d98c', 300: '#e9c25a',
          400: '#d4a017', 500: '#d4a017', 600: '#a67c00', 700: '#8a6500',
          800: '#6b4e00', 900: '#4d3800',
        },
        // Ozk brand: purple classes now render navy, orange classes render gold
        purple: {
          50: '#eef2fb', 100: '#dbe4f5', 200: '#b9cbe9', 300: '#8aa8d6',
          400: '#5b7fc0', 500: '#0A2A5E', 600: '#0A2A5E', 700: '#08224A',
          800: '#061A38', 900: '#041226',
        },
        orange: {
          50: '#fdf8e7', 100: '#f9ecc0', 200: '#f2d98c', 300: '#e9c25a',
          400: '#d4a017', 500: '#b8860b', 600: '#8a6500', 700: '#6b4e00',
          800: '#4d3800', 900: '#3a2a00',
        },
        indigo: {
          50: '#eef2fb', 100: '#dbe4f5', 200: '#b9cbe9', 300: '#8aa8d6',
          400: '#5b7fc0', 500: '#0A2A5E', 600: '#0A2A5E', 700: '#08224A',
          800: '#061A38', 900: '#041226', 950: '#020B1A',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

module.exports = config;
