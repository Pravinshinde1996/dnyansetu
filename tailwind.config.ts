import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1A5276',
          light: '#2E86C1',
          dark: '#154360',
        },
        accent: {
          DEFAULT: '#F39C12',
          hover: '#E67E22',
        },
        surface: '#F7F6F3',
      },
      fontFamily: {
        marathi: ['Mukta', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
