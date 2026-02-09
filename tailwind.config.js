/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'bitcoin-orange': '#F7931A',
        'bitcoin-purple': '#6B46C1',
        'accent-green': '#10B981',
      },
    },
  },
  plugins: [require("daisyui")],
}
