/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  extend: {
      fontFamily: {
        hanken: "var(--font-hanken-grotesk)",
        gothic: "var(--font-gothic-a1)",
        lato: "var(--font-lato)",
      },
    },
  },
  plugins: [],
};
