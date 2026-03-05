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
          background: '#0a0a0a',
          text: '#ffffff',
          card: '#1a1a1a',
        },
      },
    },
  },
  plugins: [],
}

