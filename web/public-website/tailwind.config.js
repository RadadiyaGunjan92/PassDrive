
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
          DEFAULT: "#0E4D47",
          dark: "#093B36",
          light: "#E8F1EF",
        },
        gold: {
          DEFAULT: "#8C6A1F",
          light: "#F5EEDC",
          dark: "#6E5216",
        },
      },
    },
  },
  plugins: [],
};
