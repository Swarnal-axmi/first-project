/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef2f8', 100: '#d7e0ee', 200: '#b3c2dd', 300: '#8aa3cc',
          400: '#6184bb', 500: '#3d65a5', 600: '#2b4f8c', 700: '#1f3d70',
          800: '#16315a', 900: '#0F2A4A', 950: '#0a1d33',
        },
        accent: {
          DEFAULT: '#0E9F9A', 50: '#ecfafa', 100: '#d2f2f0', 200: '#a5e5e2',
          300: '#6fd3cf', 400: '#3dbdb9', 500: '#0E9F9A', 600: '#0b7f7b',
          700: '#09615e', 800: '#074c4a', 900: '#053a39',
        },
        energy: '#F5A623',
        success: '#16A34A',
        warning: '#EAB308',
        danger: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(15,42,74,0.08), 0 4px 14px rgba(15,42,74,0.06)',
        'card-hover': '0 4px 12px rgba(15,42,74,0.12), 0 8px 24px rgba(15,42,74,0.10)',
      },
    },
  },
  plugins: [],
}
