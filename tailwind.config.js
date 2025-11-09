/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'orange-custom': '#cf7425',
        'lime-bright': '#DFFF00',
        'green-dark': '#1A2B2B',
        'green-light': '#A0FF00',
      },
    },
  },
  plugins: [],
}

