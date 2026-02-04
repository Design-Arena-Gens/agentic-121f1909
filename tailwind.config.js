/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        'cyber-dark': '#0a0e27',
        'cyber-accent': '#00f0ff',
        'cyber-border': '#1a2332',
        'cyber-panel': '#131825'
      }
    }
  },
  plugins: []
};
