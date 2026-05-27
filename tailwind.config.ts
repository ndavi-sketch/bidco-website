import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bidco: {
          green: '#0F5D3B',
          gold: '#D4A017',
          light: '#F5F5F5',
          charcoal: '#1E1E1E'
        }
      }
    }
  },
  plugins: []
} satisfies Config;
