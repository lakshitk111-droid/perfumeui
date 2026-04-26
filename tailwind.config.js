/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#121212',
          100: '#1c1c1c',
          200: '#2a2a2a',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3E5AB',
          dark: '#AA7A00',
        },
        beige: {
          DEFAULT: '#F5F5DC',
          dark: '#E8E4C9',
        }
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        sans: ['"Poppins"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

