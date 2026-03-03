import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        oxford: "#002147",
        accent: "#0066cc",
      },
    },
  },
  plugins: [],
};
export default config;