import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        primary: {
          DEFAULT: "#0466c8",
          dark: "#034ea0",
        },
        secondary: {
          DEFAULT: "#0284c7",
          light: "#7dd3fc",
        },
        accent: "#6d5ce7",
        foreground: "#0f172a",
        third: "#7FBEEB",
        fourth: "#EEF5FF",
      },
    },
  },
  plugins: [],
};
export default config;
