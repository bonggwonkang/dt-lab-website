/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Pretendard Variable', 'Pretendard', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Darker than Tailwind's defaults (800 #1f2937, 900 #111827, 950 #030712)
        // so the dark backgrounds read deeper across the site.
        gray: {
          800: '#161d2a',
          900: '#0a0f1a',
          950: '#010309',
        },
        brand: {
          indigo: '#4F46E5',
          teal: '#0D9488',
        },
      },
    },
  },
  plugins: [],
}
