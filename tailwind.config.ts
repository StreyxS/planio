import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--color-background))",
        foreground: "hsl(var(--color-foreground))",
        primary: "hsl(var(--color-primary))",
        "primary-dark": "hsl(var(--color-primary-dark))",
        accent: "hsl(var(--color-accent))",
        muted: "hsl(var(--color-muted))",
        "muted-foreground": "hsl(var(--color-muted-foreground))",
        border: "hsl(var(--color-border))",
      },
      borderRadius: {
        lg: "calc(var(--radius) + 2px)",
        md: "calc(var(--radius) + 0px)",
        sm: "calc(var(--radius) - 2px)",
      },
    },
  },
  plugins: [],
};

export default config;
