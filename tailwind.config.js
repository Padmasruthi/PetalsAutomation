/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#E11D48',   // Petal Rose / Crimson
          dark: '#0F172A',      // Slate Dark for deep tech feel
          accent: '#38BDF8',    // Cyan for hardware/circuit highlights
        }
      },
    },
  },
  plugins: [],
}