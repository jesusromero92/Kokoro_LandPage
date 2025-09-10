/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'child-marker': ['"Child Marker"', 'sans-serif'],  // Agrega la fuente personalizada
      },
    },
  },
  plugins: [],
};
