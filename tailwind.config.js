/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#ff4d88',
        royal: '#7b2cbf',
      },
      boxShadow: {
        glow: '0 0 30px rgba(255, 77, 136, 0.35)',
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        drift: 'drift 12s linear infinite',
        pulseSoft: 'pulseSoft 2.6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%': { transform: 'translateY(100vh) scale(0.8)', opacity: '0' },
          '20%': { opacity: '0.7' },
          '100%': { transform: 'translateY(-20vh) scale(1.25)', opacity: '0' },
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

