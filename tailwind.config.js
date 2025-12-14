/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#005CFF',    // الأزرق الكهربائي
        secondary: '#0A1A2F',  // الأزرق الداكن
        light: '#F4F4F4',      // الرمادي الفاتح
      },
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
