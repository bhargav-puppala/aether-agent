/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      colors: {
        ink: {
          950: '#050816',
          900: '#0a1020',
          800: '#12192e',
          700: '#1e2741'
        },
        accent: {
          400: '#5eead4',
          500: '#14b8a6',
          600: '#0f766e'
        }
      },
      boxShadow: {
        glow: '0 20px 80px rgba(20, 184, 166, 0.16)'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      },
      animation: {
        fadeUp: 'fadeUp 280ms ease-out',
        float: 'float 7s ease-in-out infinite'
      }
    }
  },
  plugins: []
};