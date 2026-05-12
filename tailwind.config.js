/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: {
          light: '#D4A574',
          DEFAULT: '#B8860B',
          medium: '#8B6914',
          dark: '#5C3A1E',
          deep: '#3E2710',
        },
        warm: {
          cream: '#FDF5E6',
          gray: '#F5F0EB',
          stone: '#E8E0D5',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
