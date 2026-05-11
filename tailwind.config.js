/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        green: {
          primary: '#4A7C59',
          dark: '#1E3A2F',
          tint: '#E8F0EB',
          hover: '#2D5040',
        },
        offwhite: '#FAFAF8',
        charcoal: '#1C2422',
        muted: '#6B7B72',
        border: '#DDE8E2',
        amber: '#F59E0B',
      },
    },
  },
  plugins: [],
};
