/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#EEF2F7",
          100: "#C9D6E7",
          200: "#9AB0CC",
          300: "#6B8BB1",
          400: "#3C6596",
          500: "#1A3A5C",
          600: "#142E4A",
          700: "#0E2238",
          800: "#0B1F3A",
          900: "#071526",
        },
        teal: {
          50: "#EDFAF8",
          100: "#C5F0EB",
          200: "#8DE1D7",
          300: "#55D2C3",
          400: "#1DC3AF",
          500: "#0E9F8E",
          600: "#0B7F71",
          700: "#085F55",
          800: "#053F39",
          900: "#021F1C",
        },
      },
      fontFamily: {
        heading: ["'Sora'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      backgroundImage: {
        "hero-pattern":
          "radial-gradient(ellipse at 70% 50%, rgba(14,159,142,0.15) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(14,46,74,0.4) 0%, transparent 50%)",
      },
    },
  },
  plugins: [],
};
