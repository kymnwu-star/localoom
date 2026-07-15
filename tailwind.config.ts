import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F8F6F2",
        ground: "#E8E5DF",
        ink: "#202020",
        accent: "#356DFF"
      },
      fontFamily: {
        sans: ["var(--font-pretendard)", "Pretendard", "Inter", "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        paper: "0 18px 60px rgba(32, 32, 32, 0.06)"
      }
    }
  },
  plugins: []
};

export default config;
