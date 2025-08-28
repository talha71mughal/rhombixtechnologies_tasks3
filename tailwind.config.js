/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sidebar: "#0f2647",
        brand: "#2b6cb0"
      },
      boxShadow: {
        card: "0 8px 24px rgba(15,38,71,0.08)"
      }
    },
  },
  plugins: [],
}
