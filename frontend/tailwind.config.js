/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Inter", "sans-serif"],
      heading: ["Poppins", "sans-serif"], // modern clean
      mono: ["Roboto Mono", "monospace"],
    },
    colors: {
      white: "#FFFFFF",
      black: "#000000",
      transparent: "transparent",

      // Brand colors
      cream: {
        50: "#FFFDF8",
        100: "#FFF8ED", // main background (like your image bg)
        200: "#FDF1DB",
        300: "#F8E7C8",
        400: "#F0D9AD",
        500: "#E8C88E",
        600: "#DAB56D",
        700: "#C59B4F",
        800: "#A87F36",
        900: "#855E24",
      },

      orange: {
        50: "#FFF5EB",
        100: "#FFE8D1",
        200: "#FFD4A8",
        300: "#FFB870",
        400: "#FF9840",
        500: "#F97316", // main accent (clock)
        600: "#EA580C",
        700: "#C2410C",
        800: "#9A3412",
        900: "#7C2D12",
      },

      blue: {
        50: "#EFF6FF",
        100: "#DBEAFE",
        200: "#BFDBFE",
        300: "#93C5FD",
        400: "#60A5FA",
        500: "#2563EB", // strong blue (calendar icon)
        600: "#1D4ED8",
        700: "#1E40AF",
        800: "#1E3A8A",
        900: "#172554",
      },

      brown: {
        50: "#F8F5F2",
        100: "#EDE3DB",
        200: "#DAC7B7",
        300: "#C7A992",
        400: "#A77F65",
        500: "#7A5640", // dark brown (text)
        600: "#5C4030",
        700: "#432E22",
        800: "#2A1C15",
        900: "#1A100D",
      },

      gray: {
        50: "#FAFAFA",
        100: "#F5F5F5",
        200: "#E5E5E5",
        300: "#D4D4D4",
        400: "#A3A3A3",
        500: "#737373",
        600: "#525252",
        700: "#404040",
        800: "#262626",
        900: "#171717",
      },
    },
    extend: {
      maxWidth: {
        maxContent: "1260px",
        maxContentTab: "650px",
      },
      keyframes: {
        rotateSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        rotateSlow: "rotateSlow 3s linear infinite",
      },

    },
  },
  plugins: [],
};


// Background → bg-cream-100
// Accent buttons → bg-orange-500 hover:bg-orange-600
// Headings → text-blue-500
// Body text → text-brown-500
// Neutral cards → bg-white shadow-md border-gray-200