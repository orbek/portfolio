/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // White ground, true greys and one cobalt accent (replaces the cream and gold palette).
        accent: {
          DEFAULT: '#1d3fd8',
          light: '#4d6bea',
          dark: '#152f9e',
          muted: 'rgba(29, 63, 216, 0.10)',
        },
        coral: '#c0504d',
        surface: {
          DEFAULT: '#ffffff',
          deep: '#ffffff',
          raised: '#ffffff',
          overlay: '#f1f1f2',
        },
        neutral: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e5e5e5',
          300: '#cfcfcf',
          400: '#6b6b6b',
          500: '#575757',
          600: '#444444',
          700: '#303030',
          800: '#1f1f1f',
          900: '#111111',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Source Serif 4', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
