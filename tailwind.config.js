/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "Afterglow" night palette: near-black ground, cool-white ink
        // values live in index.css :root
        night: 'rgb(var(--night) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        // "white" is the line/contrast colour: white at night, ink on paper
        white: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        // one face everywhere; the old names are kept so existing classes work
        script: ['"IBM Plex Mono"', '"Nanum Gothic Coding"', 'ui-monospace', 'monospace'],
        display: ['"IBM Plex Mono"', '"Nanum Gothic Coding"', 'ui-monospace', 'monospace'],
        serif: ['"IBM Plex Mono"', '"Nanum Gothic Coding"', 'ui-monospace', 'monospace'],
        body: ['"IBM Plex Mono"', '"Nanum Gothic Coding"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        grainShift: {
          '0%,100%': { transform: 'translate(0,0)' },
          '25%': { transform: 'translate(-4%,-6%)' },
          '50%': { transform: 'translate(5%,3%)' },
          '75%': { transform: 'translate(-3%,5%)' },
        },
        twinkle: {
          '0%,100%': { opacity: '0.85', transform: 'scale(1) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1.12) rotate(15deg)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        grain: 'grainShift 9s steps(8) infinite',
        twinkle: 'twinkle 3.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
