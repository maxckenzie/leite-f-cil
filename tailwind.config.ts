import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#B3001B",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#F3F3F4",
          foreground: "#353535",
        },
        destructive: {
          DEFAULT: "#B3001B",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#F3F3F4",
          foreground: "#848C8E",
        },
        accent: {
          DEFAULT: "#F0A202",
          foreground: "#353535",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#353535",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#353535",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;