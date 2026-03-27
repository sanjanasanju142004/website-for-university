/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#000000', // Apple-like absolute black
          800: '#111111',
          700: '#1c1c1e',
          600: '#2c2c2e',
          accent: '#ffffff', // Monochromatic stark accent
          purple: '#2c1e63',
          cyan: '#1d4ed8',
        }
      },
      fontFamily: {
        sans: ['"SF Pro Display"', '-apple-system', 'BlinkMacSystemFont', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
      },
      backgroundImage: {
        'premium-glow': 'radial-gradient(circle at center, rgba(30, 41, 59, 1) 0%, rgba(0, 0, 0, 1) 100%)',
      }
    },
  },
  plugins: [],
}
