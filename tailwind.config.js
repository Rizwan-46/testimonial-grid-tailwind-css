/** @type {import('tailwindcss').Config} */

const plugin = require("@tailwindcss/line-clamp");
module.exports = {
  content: ["./src/**/*.{html,js}"],

  theme: {
    screens: {
      sm: "700px",
      md: "1000px",
      lg: "1220px",
      xl: "1440px",
    },
    extend: {
      fontFamily: {
        sans: ["Barlow Semi Condensed", "sans-serif"],
      },
    },
  },
  plugins: [plugin],
};
