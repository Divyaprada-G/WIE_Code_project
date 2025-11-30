/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#00ff7f",
        "background-light": "#f0f2f5",
        "background-dark": "#0d1117",
      },
      fontFamily: {
        display: ["Roboto", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.75rem",
      },
      boxShadow: {
        'glow-primary': '0 0 15px 5px rgba(0, 255, 127, 0.3)',
      }
    },
  },
  plugins: [],
}
