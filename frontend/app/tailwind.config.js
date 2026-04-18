/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Sets Google Sans Flex as the primary sans-serif font
        sans: [
          '"Google Sans Flex"',
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      fontSize: {
        // Tiered Scale as per Typography Protocol
        // [size, { lineHeight, letterSpacing }]

        // Metadata (Label): 12px mobile / 14px desktop
        metadata: ["0.75rem", { lineHeight: "1", letterSpacing: "0.05em" }], // Mobile
        "metadata-lg": [
          "0.875rem",
          { lineHeight: "1", letterSpacing: "0.05em" },
        ], // Desktop

        // Body (Primary): 16px mobile / 18px desktop
        body: ["1rem", { lineHeight: "1.625" }],
        "body-lg": ["1.125rem", { lineHeight: "1.625" }],

        // H2 (Subhead): 24px mobile / 30px desktop
        h2: ["1.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        "h2-lg": ["1.875rem", { lineHeight: "1.2", fontWeight: "700" }],

        // H1 (Section): 32px mobile / 48px desktop
        h1: [
          "2rem",
          { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "h1-lg": [
          "3rem",
          { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" },
        ],

        // Display (Hero): 40px mobile / 64px desktop
        display: [
          "2.5rem",
          { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "display-lg": [
          "4rem",
          { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" },
        ],

        // Display (Hero): 40px mobile / 64px desktop
        footnote: ["0.75rem", { lineHeight: "1.5" }],
        "footnote-lg": ["0.875rem", { lineHeight: "1.5" }],

        // Overriding default scale to match protocol exactly
        xs: "0.75rem", // 12px
        sm: "0.875rem", // 14px
        base: "1rem", // 16px
        lg: "1.125rem", // 18px
        "2xl": "1.5rem", // 24px (H2 Mobile)
        "3xl": "1.875rem", // 30px (H2 Desktop)
        "4xl": "2.5rem", // 40px (Display Mobile)
        "5xl": "3rem", // 48px (H1 Desktop)
        "6xl": "4rem", // 64px (Display Desktop)
      },
      letterSpacing: {
        // Tightening large headings as per Section 5 of Protocol
        tightest: "-0.02em",
        wider: "0.05em",
      },
      lineHeight: {
        // Business-specific leading
        tight: "1.2",
        relaxed: "1.625",
      },
      colors: {
        // Restricting the palette to Neutral as per Protocol
        // This ensures slate/zinc/stone aren't used by accident
        neutral: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
          950: "#0a0a0a",
        },
        testcolor: "#ff0000",
        brand: "#d85f2c",
      },
    },
  },
  plugins: [],
};
