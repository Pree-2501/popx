/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        popxPurple: '#6C25FF',
        popxLightPurple: '#CBCBFF', // For the 'Already Registered' button
        popxBg: '#F7F8F9',
      },
    },
  },
  plugins: [],
}