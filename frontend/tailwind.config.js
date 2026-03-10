/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0f172a',
          panel: '#1e293b',
          border: '#334155'
        },
        brand: {
          primary: '#3b82f6',
          accent: '#06b6d4'
        }
      }
    },
  },
  plugins: [],
}
