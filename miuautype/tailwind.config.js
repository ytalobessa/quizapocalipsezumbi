/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        rot: '#0a0f0a',
        toxic: '#39FF14',
        blood: '#8b0000',
        bloodlight: '#c81e1e',
        hazard: '#e8c400',
      },
      fontFamily: {
        horror: ['Nosifer', 'cursive'],
        glitch: ['"Rubik Glitch"', 'Oswald', 'sans-serif'],
        sub: ['Oswald', 'sans-serif'],
        mono: ['"Special Elite"', 'monospace'],
      },
    },
  },
  plugins: [],
}
