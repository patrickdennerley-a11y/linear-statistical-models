/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Confidence heatmap colors
        'mastery-low': '#ef4444',      // Red - low confidence
        'mastery-medium': '#f59e0b',   // Amber - medium confidence
        'mastery-high': '#22c55e',     // Green - high confidence
        'mastery-locked': '#6b7280',   // Gray - locked
        // App theme
        'primary': '#3b82f6',
        'primary-dark': '#2563eb',
        'secondary': '#8b5cf6',
        'background': '#0f172a',
        'surface': '#1e293b',
        'surface-light': '#334155',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
