import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'midnight-purple': '#0E001B',
        'royal-violet': '#8B5CF6',
        'lavender-glow': '#B497FF',
        'electric-white': '#FFFFFF',
        'cool-gray': '#D1D5DB',
        'deep-indigo': '#1C0233',
        'neon-lilac': '#D8AFFF',
      },
    },
  },
  plugins: [require('daisyui')],
}
export default config