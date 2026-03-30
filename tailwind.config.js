/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Dark Fintech Theme - Primary
        primary: "#3B82F6",
        "primary-dark": "#2563EB",
        "primary-light": "#60A5FA",
        
        // Secondary/Accent colors
        secondary: "#00C853",
        "secondary-dark": "#00E676",
        tertiary: "#FF6D00",
        
        // Background colors
        background: "#010409",
        surface: "#0D1117",
        "surface-variant": "#161B22",
        
        // Text colors
        "text-primary": "#E6EDF3",
        "text-secondary": "#8B949E",
        "text-muted": "#6E7681",
        
        // Border/Outline
        border: "#30363D",
        outline: "#21262D",
        
        // Status colors
        success: "#00E676",
        error: "#FF5252",
        warning: "#FFC107",
        info: "#448AFF",
        
        // Gambling indicators
        win: "#00E676",
        loss: "#FF5252",
        push: "#6E7681",
        
        // Confidence levels
        "confidence-high": "#00E676",
        "confidence-medium": "#FFC107",
        "confidence-low": "#FF9100",
      },
    },
  },
  plugins: [],
};
