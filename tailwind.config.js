/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: "#D4AF37"
      },
      boxShadow: {
        glow: "0 0 30px rgba(212,175,55,0.25)"
      }
    },
  },
  plugins: [],
};
