import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0D1B3E",
        gold: "#C9A84C",
        goldDark: "#8B7355",
        teal: "#2D5A4F",
        mauve: "#7B6B8D",
        cream: "#FAF8F5",
        saffron: "#E68A00",
        maroon: "#7B1113",
        deepMaroon: "#4A0A0C",
        emerald: "#2D5A27",
      },
      fontFamily: {
        body: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
        hindi: ["var(--font-amita)", "cursive"],
        ams: ["AmsUttar", "cursive"],
        kruti: ["KrutiDev", "sans-serif"],
        tiro: ["var(--font-tiro)", "serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        cinzel: ["var(--font-cinzel)", "serif"],
        english: ["var(--font-english)", "cursive"],
      },
      animation: {
        marquee: "marquee var(--duration) linear infinite",
        "float-slow": "float 14s ease-in-out infinite",
        "float-fast": "float 8s ease-in-out infinite",
        "shimmer": "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
