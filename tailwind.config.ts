import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#dceeff",
          200: "#b9dfff",
          300: "#8cc7ff",
          400: "#5ca8ff",
          500: "#2b85ff",
          600: "#1767e6",
          700: "#114fc0",
          800: "#123f90",
          900: "#122f66",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
