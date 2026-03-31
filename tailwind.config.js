/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* YOUR COLORS (kept) */
        'primary': '#174e1f',
        'primary-dull': '#1a5722',
        'default': '#374151',

        /* 🔥 NEW BRAND COLORS (added) */
        brand: {
          cream: "#EDE6DD",
          clay: "#C47A4A",
          ink: "#1F2A24",
          stone: "#6B7280",
          sand: "#E6C7A8",
          card: "#F4EFE9",
          dark: "#0F2A22",
        }
        
      },
      fontFamily: {
        'outfit': ['Outfit', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],

        /* NEW */
        'serif': ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}