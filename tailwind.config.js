/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'egypt-peach': '#FFE7DE',
        'egypt-brown': '#72533F',
        'egypt-bg': '#FFFBF9',
        'egypt-hover': '#A6725E',
        'egypt-footer-dark': '#674530',
        'egypt-yellow': '#FEF3C6',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
        arial: ['Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}