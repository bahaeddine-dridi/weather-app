/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'weather-blue': '#5B9FED',
        'weather-purple': '#8B5CF6',
        'weather-dark': '#1E293B',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
