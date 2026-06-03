/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#1d4ed8",
          700: "#1e3a8a",
          800: "#1e3a8a",
          900: "#0f2560",
          DEFAULT: "#1d4ed8",
        },
        accent: {
          DEFAULT: "#06b6d4",
          light: "#cffafe",
          dark: "#0e7490",
        },
        medical: {
          green: "#10b981",
          teal: "#0d9488",
          navy: "#0f2560",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0f2560 0%, #1d4ed8 50%, #06b6d4 100%)",
        "card-gradient": "linear-gradient(145deg, #ffffff 0%, #f0f7ff 100%)",
        "section-gradient": "linear-gradient(180deg, #f8faff 0%, #ffffff 100%)",
      },
      boxShadow: {
        card: "0 4px 24px rgba(29, 78, 216, 0.08)",
        "card-hover": "0 12px 40px rgba(29, 78, 216, 0.18)",
        nav: "0 2px 20px rgba(15, 37, 96, 0.12)",
        hero: "0 20px 60px rgba(15, 37, 96, 0.3)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-in": "slideIn 0.5s ease-out forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
