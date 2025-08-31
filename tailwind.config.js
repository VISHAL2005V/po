/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        "text-gradient": {
          "0%, 100%": { color: "#6366F1" }, // Indigo
          "25%": { color: "#EC4899" }, // Pink
          "50%": { color: "#F59E0B" }, // Amber
          "75%": { color: "#10B981" }, // Green
        },
      },
      animation: {
        "text-gradient": "text-gradient 6s infinite linear",
      },
    },
  },
  plugins: [],
}
