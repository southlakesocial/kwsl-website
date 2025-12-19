/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'kw-red': '#C8102E',
        'kw-gray': '#54585A',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}