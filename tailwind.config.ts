import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: { DEFAULT: "1.5rem", lg: "2rem" },
        screens: { sm: "100%", md: "100%", lg: "1024px", xl: "1280px" },
      },
    },
  },
  plugins: [],
};

export default config;
