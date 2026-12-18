
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "../shared-ui/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        racing: {
          DEFAULT: "#17324D",
          dark: "#102438",
          light: "#EAF2F8",
        },
        gold: {
          DEFAULT: "#4A9BCB",
          light: "#E8F5FC",
          dark: "#2878A8",
        },
      },
    },
  },
  plugins: [],
};
