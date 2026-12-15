/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f8fa',
          100: '#e9edf1',
          200: '#d3dae1',
          300: '#aab6c1',
          400: '#6f7f8e',
          500: '#4c5c6b',
          600: '#34434f',
          700: '#24303a',
          800: '#182128',
          900: '#0f151a',
        },
        brand: {
          50: '#eef7f4',
          100: '#d6ede5',
          200: '#aedbcd',
          300: '#7dc2ae',
          400: '#4ea58e',
          500: '#2f8875',
          600: '#206d5e',
          700: '#1a574c',
          800: '#16453d',
          900: '#113630',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
