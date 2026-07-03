/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        saffron: { DEFAULT: "#E8641B", light: "#F59E0B" },
        gold: { DEFAULT: "#E2B04A", light: "#F7D488" },
        maroon: { DEFAULT: "#6E1423", dark: "#3E0A12" },
        cream: { DEFAULT: "#FBF3E4", light: "#FFF9EF", dark: "#F6E7CB" },
        brown: "#40210F",
        ink: "#2B130B",
        muted: "#7A5A48",
      },
      fontFamily: {
        display: ['"Tiro Devanagari Marathi"', "serif"],
        sans: ["Mukta", "sans-serif"],
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shine: {
          "0%": { transform: "translateX(-120%)" },
          "55%, 100%": { transform: "translateX(120%)" },
        },
      },
      animation: {
        marquee: "marquee 24s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
        "spin-slow": "spin 26s linear infinite",
        shine: "shine 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
