/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.{html,js,php}"],
  theme: {
    container: {
      padding: "15px",
      center: true,
      screens: {
        sm: "100%",
        md: "767px",
        lg: "991px",
        xl: "1199px",
      },
    },
    fontSize: {
      xs: "12px",
      sm: "14px",
      md: "16px",
      lg: "18px",
      xl: "20px",
      "2xl": "30px",
      "3xl": "40px",
      "4xl": "58px",
    },
    screens: {
      //as per bs3
      "2xl": { max: "1399px" },
      xl: { max: "1199px" },
      lg: { max: "991px" },
      md: { max: "767px" },
      sm: { max: "575px" },
    },
    extend: {
      colors: {
        p: {
          1: "var(--color-p-1)",
          2: "var(--color-p-2)",
          2: "var(--color-p-2-hover)",
        },
        s: {
          1: "var(--color-s-1)",
        },
        b: {
          1: "var(--color-b-1)",
          2: "var(--color-b-2)",
        },
        g: {
          1: "var(--color-g-1)",
          2: "var(--color-g-2)",
          3: "var(--color-g-3)",
        },
        w: {
          1: "var(--color-w-1)",
        },
      },

      fontFamily: {
        grotesk: ["Space Grotesk", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
