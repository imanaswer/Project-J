/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'red-primary':  '#B11226',
        'red-hover':    '#7A0C1A',
        'black-base':   '#121212',
        'grey-surface': '#1E1E1E',
        'grey-border':  '#2A2A2A',
        'grey-muted':   '#9AA0A6',
        'white-primary':'#F5F5F5',
      },
      fontFamily: {
        sans:    ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        heading: ['Poppins', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        card:   '16px',
        button: '10px',
        pill:   '999px',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up':  'fadeUp 0.5s ease both',
        'fade-in':  'fadeIn 0.3s ease both',
        'scale-in': 'scaleIn 0.25s ease both',
      },
    },
  },
  plugins: [],
};
