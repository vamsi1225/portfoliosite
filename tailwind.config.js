module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0D12",
        surface: "#12161D",
        surfaceRaised: "#171C24",
        borderc: "#232933",
        textmuted: "#8B95A5",
        textfaint: "#5B6272",
        amber: { DEFAULT: "#F2B84B" },
        teal: { DEFAULT: "#4FD1B3" },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Helvetica Neue"',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          '"SF Mono"',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      fontSize: {
      'h1': ['2.25rem', { lineHeight: '2.75rem', fontWeight: '700' }],
      'h2': ['1.75rem', { lineHeight: '2.25rem', fontWeight: '600' }],
      'h3': ['1.5rem', { lineHeight: '2rem', fontWeight: '600' }],
      'p': ['1rem', { lineHeight: '1.75rem', fontWeight: '400' }],
      'small': ['0.875rem', { lineHeight: '1.5rem', fontWeight: '400' }],
    },
    },
  },
  plugins: [],
};


