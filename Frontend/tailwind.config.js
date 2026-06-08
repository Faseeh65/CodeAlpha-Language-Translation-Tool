/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 22px 60px rgba(15, 23, 42, 0.12)',
        glow: '0 22px 55px rgba(147, 51, 234, 0.32)',
      },
    },
  },
  plugins: [],
};
