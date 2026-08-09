/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      keyframes: {
        borderGlow: {
          '0%, 100%': { opacity: '0.5', boxShadow: '0 0 0 0 rgba(212,175,55,0.4)' },
          '50%': { opacity: '1', boxShadow: '0 0 10px 2px rgba(212,175,55,0.3)' },
        },
      },
      animation: {
        'border-glow': 'borderGlow 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
