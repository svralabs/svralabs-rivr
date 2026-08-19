/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#f0f0f0',
        heading: '#5E6470',
        'hero-overlay': 'rgba(8,12,24,0.55)',
        'hero-overlay-bottom': 'rgba(6,10,20,0.75)',
        'hero-heading': '#F3F4F7',
        'hero-text': 'rgba(243,244,247,0.75)',
        'hero-text-dim': 'rgba(243,244,247,0.6)',
        primary: {
          DEFAULT: 'rgba(30,50,90,0.95)',
          light: 'rgba(30,50,90,0.1)',
          bg: 'rgba(30,50,90,0.05)',
          border: 'rgba(30,50,90,0.1)',
          text: 'rgba(30,50,90,0.9)',
          textDim: 'rgba(30,50,90,0.6)',
          textLight: 'rgba(30,50,90,0.4)',
          textLighter: 'rgba(30,50,90,0.8)',
          hover: 'rgba(30,50,90,1)',
        },
        white: {
          overlay: 'rgba(255,255,255,0.1)',
          overlayHover: 'rgba(255,255,255,0.15)',
          overlayStrong: 'rgba(255,255,255,0.95)',
          overlayMed: 'rgba(255,255,255,0.9)',
          overlayLight: 'rgba(255,255,255,0.85)',
          overlayLighter: 'rgba(255,255,255,0.8)',
          overlay20: 'rgba(255,255,255,0.2)',
          overlay10: 'rgba(255,255,255,0.1)',
          overlay5: 'rgba(255,255,255,0.05)',
          overlay60: 'rgba(255,255,255,0.6)',
          overlay40: 'rgba(255,255,255,0.4)',
          overlay30: 'rgba(255,255,255,0.3)',
          overlay15: 'rgba(255,255,255,0.15)',
        },
        dark: {
          bg: 'rgba(20,30,55,0.55)',
        }
      },
      fontFamily: {
        helvetica: ['Helvetica Regular', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
        '7xl': '3.5rem',
      },
    },
  },
  plugins: [],
}