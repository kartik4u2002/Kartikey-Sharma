/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--color-canvas) / <alpha-value>)',
        card: 'rgb(var(--color-card) / <alpha-value>)',
        subtle: 'rgb(var(--color-subtle) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
        focus: 'rgb(var(--color-focus-ring) / <alpha-value>)',
        brand: {
          DEFAULT: 'rgb(var(--color-brand) / <alpha-value>)',
          hover: 'rgb(var(--color-brand-hover) / <alpha-value>)',
          ink: 'rgb(var(--color-brand-ink) / <alpha-value>)',
          light: 'rgb(var(--color-brand-light) / <alpha-value>)',
          border: 'rgb(var(--color-brand-border) / <alpha-value>)',
        },
        ink: {
          primary: 'rgb(var(--color-ink-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
        },
        input: {
          bg: 'rgb(var(--color-input-bg) / <alpha-value>)',
          border: 'rgb(var(--color-input-border) / <alpha-value>)',
        },
        warning: {
          bg: 'rgb(var(--color-warning-bg) / <alpha-value>)',
          border: 'rgb(var(--color-warning-border) / <alpha-value>)',
          text: 'rgb(var(--color-warning-text) / <alpha-value>)',
          icon: 'rgb(var(--color-warning-icon) / <alpha-value>)',
        },
        success: {
          bg: 'rgb(var(--color-success-bg) / <alpha-value>)',
          border: 'rgb(var(--color-success-border) / <alpha-value>)',
          text: 'rgb(var(--color-success-text) / <alpha-value>)',
          icon: 'rgb(var(--color-success-icon) / <alpha-value>)',
        },
        danger: {
          bg: 'rgb(var(--color-danger-bg) / <alpha-value>)',
          border: 'rgb(var(--color-danger-border) / <alpha-value>)',
          text: 'rgb(var(--color-danger-text) / <alpha-value>)',
          icon: 'rgb(var(--color-danger-icon) / <alpha-value>)',
        },
        info: {
          bg: 'rgb(var(--color-info-bg) / <alpha-value>)',
          border: 'rgb(var(--color-info-border) / <alpha-value>)',
          text: 'rgb(var(--color-info-text) / <alpha-value>)',
          icon: 'rgb(var(--color-info-icon) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'card-hover': '0 4px 12px -2px rgba(0, 0, 0, 0.14)',
      },
    },
  },
  plugins: [],
};
