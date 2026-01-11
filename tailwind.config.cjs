/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'ui-sans-serif', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        accent: {
          500: '#fbbf24',
          600: '#d97706',
          400: '#fcd34d'
        },
        dark: {
          900: '#000000',
          800: '#09090b',
        }
      },
      boxShadow: {
        soft: '0 24px 60px rgba(0,0,0,0.5)',
        glow: '0 0 20px rgba(245, 158, 11, 0.5)'
      }
    }
  },
  plugins: []
};


