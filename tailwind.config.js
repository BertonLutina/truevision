/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#C6B091',
        accent2: '#D4C7A9',
        accent3: '#E2D9C4',
        accent4: '#F0EADF',
        primary: '#063E23',
        'primary-dark': '#042D19',
        'dark-text': '#1A1A1A',
        'gray-text': '#6B6B6B',
        'dark-border': '#D4D4D4',
        'light-border': '#E5E5E5',
        'bg-light': '#F5F5F5',
        'bg-medium': '#EBEBEB',
      },
      fontFamily: {
        heading: ['"Clash Display"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
