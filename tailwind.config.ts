import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}', './functions/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        clean: {
          blue: '#0877d6',
          deep: '#072d5d',
          pale: '#eef9ff',
          line: '#06b850',
          border: '#d4ebfb',
        },
      },
      boxShadow: {
        clean: '0 7px 18px rgba(8, 92, 150, .13)',
      },
      fontFamily: {
        sans: ['Yu Gothic', 'Hiragino Kaku Gothic ProN', 'Meiryo', 'sans-serif'],
        mincho: ['Yu Mincho', 'Hiragino Mincho ProN', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
