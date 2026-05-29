/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandDark: "#0B0F19",
        brandCard: "#161B26",
        brandAccent: "#3B82F6",
      }
    },
  },
  plugins: [],
}