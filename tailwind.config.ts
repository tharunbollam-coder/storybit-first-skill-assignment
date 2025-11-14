import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#E50914",
        "brand-muted": "#221F1F",
      },
      backgroundImage: {
        "hero-fade":
          "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(10,10,11,0.8) 70%, #050505 100%)",
        "card-glow":
          "linear-gradient(135deg, rgba(229,9,20,0.25), rgba(58,58,63,0.35))",
      },
      boxShadow: {
        glow: "0 10px 30px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;

