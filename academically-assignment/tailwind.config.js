/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        myfont: ["Axiforma", "sans-serif"], // now you can use 'font-myfont'
      },
    },
  },
  plugins: [],
};
