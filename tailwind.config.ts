import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { night: "#03050d", gold: "#d6b260", champagne: "#ecd08c", ivory: "#f6edd9" },
      fontFamily: { wish: ["Georgia", '"Times New Roman"', "serif"] },
      keyframes: { fade: { from: { opacity: "0" }, to: { opacity: "1" } } },
      animation: { fade: "fade 1.4s ease-out both" },
    },
  },
  plugins: [],
};
export default config;
