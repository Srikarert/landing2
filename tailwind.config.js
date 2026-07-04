/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          emerald: {
            50: '#f0fdf4',
            100: '#dcfce7',
            200: '#bbf7d0',
            300: '#86efac',
            400: '#4ade80',
            500: '#22c55e',
            600: '#16a34a',
            700: '#15803d',
            800: '#166534',
            900: '#14532d',
            950: '#064e3b', // Primary brand emerald green
          },
          gold: {
            50: '#fdfbeb',
            100: '#fbf7c7',
            200: '#f7ed90',
            300: '#f1db50',
            400: '#eac424',
            500: '#d4af37', // Gold accent
            600: '#b88d22',
            700: '#94671a',
            800: '#7a5119',
            900: '#644118',
            950: '#3a210b',
          },
          charcoal: {
            50: '#f6f6f6',
            100: '#e7e7e7',
            200: '#d1d1d1',
            300: '#b0b0b0',
            400: '#888888',
            500: '#6d6d6d',
            600: '#5d5d5d',
            700: '#4f4f4f',
            800: '#454545',
            900: '#1f2937', // Charcoal
            950: '#111827', // Very dark charcoal
          },
          cream: {
            50: '#fcfcf9', // Background light cream
            100: '#faf8f2',
            200: '#f4efe0',
            300: '#e8ddc4',
            400: '#d8c5a1',
            500: '#c5a880',
            600: '#b48f65',
            700: '#9b714f',
            800: '#7e5a42',
            900: '#674a38',
            950: '#38261c',
          }
        }
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(6, 78, 59, 0.08)',
        'premium-hover': '0 20px 40px -15px rgba(6, 78, 59, 0.15)',
        'gold-glow': '0 4px 20px -2px rgba(212, 175, 55, 0.2)',
        'emerald-glow': '0 4px 20px -2px rgba(6, 78, 59, 0.2)',
      }
    },
  },
  plugins: [],
}
