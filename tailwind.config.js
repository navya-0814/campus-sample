/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  extend: {
    height: {
      'screen-minus-navbar': 'calc(100vh - 64px)' // if navbar height is 64px
    }
  }
},
  plugins: [],
}

