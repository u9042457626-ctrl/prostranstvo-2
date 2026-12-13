/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F7F4EF',
        paper: '#FFFDFC',
        cream: '#F1ECE5',
        sage: '#DDE7DF',
        leaf: '#B9CBBF',
        olive: '#6C887A',
        deep: '#355B52',
        ink: '#263E39',
        body: '#4E5F59',
        muted: '#72807B',
        line: '#DDD9D1',
        dark: '#355B52',
        darkdeep: '#233C36',
        rose: '#A98274',
        rose2: '#A98274',
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif'],
        serif: ['Manrope', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
