/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        system: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Text',
          'SF Pro Display',
          'Helvetica Neue',
          'PingFang SC',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        accent: '#007AFF',
        tl: {
          close: '#FF5F57',
          min: '#FEBC2E',
          zoom: '#28C840',
          inactive: '#DCDCDC',
        },
      },
      transitionTimingFunction: {
        macos: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
