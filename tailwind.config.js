/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          offwhite: '#F9F8F6',
          wood: '#C1A186',
          darkgray: '#4A4A4A',
          darkgreen: '#2A3B32',
          zirconblue: '#4A6274',
        }
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'sans-serif'],
        serif: ['"Noto Serif TC"', 'serif'],
      }
    },
  },
  plugins: [],
}
