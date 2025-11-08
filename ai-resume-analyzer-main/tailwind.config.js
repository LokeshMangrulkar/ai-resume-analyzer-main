/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class', // Enable dark mode with class strategy
  theme: {
    extend: {
      colors: {
        // Dark theme colors
        dark: {
          DEFAULT: '#1a1b1e',
          50: '#2c2d31',
          100: '#242529',
          200: '#1a1b1e',
          300: '#141517',
          400: '#0c0c0e',
        },
        primary: {
          DEFAULT: '#3b82f6',
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Light blue accents
        'light-blue': {
          100: '#c1d3f8',
          200: '#a7bff1',
        },
        // Badge colors
        badge: {
          green: {
            bg: '#d5faf1',
            text: '#254d4a',
            dark: {
              bg: '#0d3331',
              text: '#6ee7d3',
            },
          },
          red: {
            bg: '#f9e3e2',
            text: '#752522',
            dark: {
              bg: '#431311',
              text: '#f1a09d',
            },
          },
          yellow: {
            bg: '#fceed8',
            text: '#73321b',
            dark: {
              bg: '#422112',
              text: '#ffc38f',
            },
          },
        },
      },
      fontFamily: {
        sans: ['Mona Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}