/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        gold: {
          50: "#e8dfc8",
          100: "#d4c5a0",
          200: "#c9a94e",
          300: "#c4a85a",
          400: "#b5975a",
          500: "#a38548",
          600: "#8a7340",
          700: "#7a6840",
          800: "#9a8e6e",
          900: "#d4b87a",
        },
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          from: { opacity: "0", transform: "translateX(-24px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        fadeInRight: {
          from: { opacity: "0", transform: "translateX(24px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(1) rotate(0deg)" },
          "50%": { opacity: "0.6", transform: "scale(1.15) rotate(15deg)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.5s ease-out both",
        "fade-in-left": "fadeInLeft 0.7s ease-out",
        "fade-in-right": "fadeInRight 0.7s ease-out",
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 3.5s linear infinite",
        sparkle: "sparkle 4s ease-in-out infinite",
        "sparkle-d1": "sparkle 4s ease-in-out infinite 1.3s",
        "sparkle-d2": "sparkle 4s ease-in-out infinite 2.6s",
        "sparkle-slow": "sparkle 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
