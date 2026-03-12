/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefbf3",
          100: "#d7f5e1",
          200: "#b1eac8",
          300: "#7dd8a6",
          400: "#45bc7e",
          500: "#259f63",
          600: "#187f4e",
          700: "#146540",
          800: "#135135",
          900: "#11432d"
        },
        ink: "#12211b",
        sand: "#f8f5ef"
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 45px -24px rgba(18, 33, 27, 0.28)"
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top left, rgba(37,159,99,0.2), transparent 38%), linear-gradient(135deg, #f8f5ef 0%, #ffffff 55%, #eefbf3 100%)"
      }
    }
  },
  plugins: []
};
