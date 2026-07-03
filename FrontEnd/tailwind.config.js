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
          indigo: '#667eea',
          purple: '#764ba2',
          pink: '#f093fb',
          rose: '#f5576c',
          violet: '#7c3aed',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 30%, #f093fb 70%, #f5576c 100%)',
        'brand-gradient-btn': 'linear-gradient(135deg, #667eea, #f5576c)',
      },
      animation: {
        'pop-in': 'pop-in 0.2s ease',
      },
      keyframes: {
        'pop-in': {
          from: { opacity: 0, transform: 'scale(0.95) translateY(10px)' },
          to: { opacity: 1, transform: 'scale(1) translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
