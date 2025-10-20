/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      width: {
        '18': '4.5rem',
        '16': '4rem',
      },
      height: {
        '18': '4.5rem',
        '16': '4rem',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
};
