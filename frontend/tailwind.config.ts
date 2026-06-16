import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      // ඔයාට වෙනස්ම grid columns (උදා: 9 columns) හෝ custom values ඕනේ නම් ඒවා මෙතන extend කරන්න පුළුවන්
    },
  },
  plugins: [],
};

export default config;