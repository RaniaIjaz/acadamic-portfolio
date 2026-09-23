/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");

module.exports = {
  darkMode: "class",
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      colors: {
        primary: {
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
        secondary: {
          400: "#f472b6",
          500: "#ec4899",
          600: "#db2777",
        },
        light: {
          bg: colors.white,
          text: colors.gray[900],
        },
        dark: {
          bg: colors.gray[900],
          text: colors.gray[50],
        },
      },
    },
  },
  plugins: [],
};
