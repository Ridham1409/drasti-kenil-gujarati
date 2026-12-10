/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          maroon: "#5E0B15",
          red: "#851824",
          crimson: "#9B111E",
          gold: "#D4AF37",
          goldLight: "#F3E5AB",
          goldDark: "#996515",
          amber: "#FFBF00",
          cream: "#FDFBF7",
          creamDark: "#F7F1E5",
          parchment: "#FAF5EA",
          emerald: "#1B4D3E",
          charcoal: "#1A1A1A",
        }
      },
      fontFamily: {
        serif: ['"Rasa"', '"Noto Serif Gujarati"', 'serif'],
        royal: ['"Noto Serif Gujarati"', '"Rasa"', 'serif'],
        cinzel: ['"Rasa"', '"Noto Serif Gujarati"', 'serif'],
        cormorant: ['"Rasa"', '"Noto Serif Gujarati"', 'serif'],
        gujarati: ['"Anek Gujarati"', '"Noto Sans Gujarati"', 'sans-serif'],
        gujaratiSerif: ['"Noto Serif Gujarati"', '"Rasa"', 'serif'],
        script: ['"Rasa"', '"Noto Serif Gujarati"', 'serif'],
        body: ['"Anek Gujarati"', '"Noto Sans Gujarati"', 'sans-serif'],
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(4deg)' },
        }
      },
      animation: {
        shimmer: 'shimmer 4s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
        spinSlow: 'spinSlow 35s linear infinite',
        sway: 'sway 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
