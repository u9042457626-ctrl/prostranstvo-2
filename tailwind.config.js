/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F2F8F8',
        paper: '#FDFFFF',
        cream: '#E8F4F4',
        sage: '#D0EDED',
        leaf: '#A8DCDC',
        olive: '#4A9D9C',
        deep: '#0D6E6C',
        ink: '#0A3D3C',
        body: '#2D5554',
        muted: '#5A8584',
        line: '#C8E4E4',
        dark: '#0A3D3C',
        darkdeep: '#062827',
        rose: '#4A9D9C',
        rose2: '#0D6E6C',
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif'],
        serif: ['Manrope', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
