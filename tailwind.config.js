/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe',
          300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1',
          600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81'
        },
        dark: {
          bg: '#070812',
          card: '#0f1224',
          panel: '#141830',
          border: '#1e2044'
        }
      },
      boxShadow: {
        'glow-brand': '0 0 40px rgba(99,102,241,0.35)',
        'glow-purple': '0 0 40px rgba(168,85,247,0.35)',
        '3d': '0 20px 40px -10px rgba(0,0,0,0.6), 0 0 60px -15px rgba(139,92,246,0.4)',
        '3d-hover': '0 40px 80px -20px rgba(0,0,0,0.7), 0 0 100px -20px rgba(139,92,246,0.6)'
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 20s linear infinite'
      }
    }
  },
  plugins: []
};