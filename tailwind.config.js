/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FFF8EE',
          dark: '#FBEEDD',
        },
        blush: {
          50: '#FFF1F3',
          100: '#FFE1E6',
          200: '#FFC4D0',
          300: '#FFA3B5',
          400: '#FB859B',
          500: '#F4657F', // primary pink
          600: '#E24B67',
        },
        lilac: {
          100: '#EFEBFB',
          200: '#DCD3F7',
          300: '#C4B4F2',
          400: '#AB93EA',
          500: '#9478E0', // primary purple
        },
        butter: {
          100: '#FFF6DC',
          200: '#FCEAB3',
          300: '#F9D77E', // primary yellow
          400: '#F3C34D',
        },
        sage: {
          100: '#EAF3EA',
          300: '#BFDFC2',
        },
        blue:{
          500:'#001d84',
        }
      },
      fontFamily: {
        heading: ['var(--font-baloo)', 'ui-rounded', 'sans-serif'],
        body: ['var(--font-quicksand)', 'ui-sans-serif', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        cute: '0 8px 24px -8px rgba(226, 75, 103, 0.25)',
        soft: '0 4px 14px -4px rgba(0,0,0,0.08)',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        popIn: {
          '0%': { transform: 'scale(0.8)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        swipeHint: {
          '0%, 100%': { transform: 'translateX(0) rotate(3deg)' },
          '50%': { transform: 'translateX(6px) rotate(3deg)' },
        },
      },
      animation: {
        wiggle: 'wiggle 1.2s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
        popIn: 'popIn 0.25s ease-out',
        swipeHint: 'swipeHint 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
