/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bela: {
          bg: "#f7f5f2",
          panel: "#ffffff",
          primary: "#c2a97e",   // warmes Beige / Gold
          text: "#2b2b2b",
          muted: "#7a7a7a",
        },
      },
      boxShadow: {
        soft: "0 20px 40px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
