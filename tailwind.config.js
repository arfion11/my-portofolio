/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // "QA report sheet" palette
        paper: '#E9EDF1', // cool report paper
        sheet: '#F7F9FB', // raised sheet
        ink: '#17222D', // slate ink, body text
        graphite: '#4A5866', // secondary text (7.0:1 on paper)
        rule: '#C9D2DB', // hairlines, grid
        pass: '#17703F', // passed test
        fail: '#B4321A', // bug / failed test
        marker: '#F6DC4C', // highlighter annotation
        console: '#1B2733', // test runner panel
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        page: '72rem',
      },
    },
  },
  plugins: [],
};
