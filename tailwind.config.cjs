module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",    // Modern blue
        secondary: "#06B6D4",  // Vibrant cyan
        dark: "#0D1117",       // GitHub-like dark background
        grayDark: "#1F2937",   // Deep gray for sections
        light: "#F3F4F6",      // Light grayish white for contrast
      },
      borderRadius: {
        '2xl': '1rem',
      },
      boxShadow: {
        soft: '0 4px 14px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}