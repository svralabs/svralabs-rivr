/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // From CSS variables
        bg: '#f0f0f0',
        heading: '#5E6470',
        'hero-overlay': 'rgba(8,12,24,0.55)',
        'hero-overlay-bottom': 'rgba(6,10,20,0.75)',
        'hero-heading': '#F3F4F7',
        'hero-text': 'rgba(243,244,247,0.75)',
        'hero-text-dim': 'rgba(243,244,247,0.6)',
        'primary': 'rgba(30,50,90,0.95)',
        'primary-light': 'rgba(30,50,90,0.8)',
        'primary-bg': 'rgba(30,50,90,0.1)',
        'primary-bg-hover': 'rgba(30,50,90,0.05)',
      },
      fontFamily: {
        helvetica: ['Helvetica Regular', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1.5rem',
        '2xl': '2rem',
        '3xl': '3rem',
      },
    },
  },
  plugins: [],
}
