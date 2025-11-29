/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        earth: {
          green: '#22c55e',
          darkGreen: '#16a34a',
          brown: '#92400e',
          amber: '#f59e0b',
          lightBrown: '#d97706',
        },
      },
    },
  },
  presets: [require("nativewind/tailwind/config")],
  plugins: [],
};


