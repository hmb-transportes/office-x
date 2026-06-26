/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ofx: {
          red: '#DC2626',
          'red-dark': '#7F1D1D',
          'red-light': '#EF4444',
        },
        whatsapp: '#25D366',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        'ibm-plex': ['IBM Plex Sans', 'sans-serif'],
        'jetbrains': ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
