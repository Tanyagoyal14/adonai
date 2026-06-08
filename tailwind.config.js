/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        luxury: "0 24px 80px rgba(15, 17, 21, 0.22)"
      }
    }
  },
  plugins: []
};
