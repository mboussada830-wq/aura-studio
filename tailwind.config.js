/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        blue: '#0302FE',
        ink: '#0A0A0A',
        faint: '#8A8A8A',
        line: '#E4E4E4',
        paper: '#FFFFFF',
      },
      fontFamily: {
        sans: ['var(--font-urbanist, Urbanist)', 'Urbanist', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        eyebrow: ['0.75rem', { lineHeight: '1', letterSpacing: '0.14em' }],
        display: ['clamp(2.5rem, 7vw, 5.5rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
      },
      borderRadius: {
        none: '0px',
        DEFAULT: '0px',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
