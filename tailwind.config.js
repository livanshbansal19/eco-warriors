/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123D2A',
          900: '#0C2B1D',
          800: '#123D2A',
          700: '#195439',
        },
        eco: {
          primary: '#218C55',
          dark: '#196F43',
          leaf: '#70B77E',
          mint: '#DFF3E4',
          cream: '#F8FAF5',
          ink: '#1D2922',
          muted: '#4A5D52',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(18, 61, 42, 0.06), 0 2px 8px -2px rgba(18, 61, 42, 0.04)',
        card: '0 10px 30px -10px rgba(18, 61, 42, 0.12)',
        elevated: '0 20px 45px -15px rgba(18, 61, 42, 0.2)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        floatLeaf: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)', opacity: '0.65' },
          '33%': { transform: 'translateY(-18px) translateX(12px) rotate(14deg)', opacity: '0.85' },
          '66%': { transform: 'translateY(-8px) translateX(-10px) rotate(-10deg)', opacity: '0.55' },
        },
        driftDown: {
          '0%': { transform: 'translateY(-10vh) translateX(0px) rotate(0deg)', opacity: '0' },
          '15%': { opacity: '0.55' },
          '85%': { opacity: '0.45' },
          '100%': { transform: 'translateY(105vh) translateX(60px) rotate(220deg)', opacity: '0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'float-leaf': 'floatLeaf 8s ease-in-out infinite',
        'drift-down': 'driftDown 18s linear infinite',
        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
        'scale-in': 'scaleIn 0.25s ease-out forwards',
      },
    },
  },
  plugins: [],
};
