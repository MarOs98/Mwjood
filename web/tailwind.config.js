/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1E3A8A',
        secondary: '#FACC15',
        background: '#F9FAFB',
        text: { DEFAULT: '#111827', secondary: '#6B7280' },
        success: '#22C55E',
        error: '#EF4444',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Open Sans', 'sans-serif'],
      },
      borderRadius: { card: '16px', button: '12px' },
      spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
    },
  },
  plugins: [],
}
