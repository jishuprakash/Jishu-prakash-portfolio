/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // NOTE: void/ink now resolve through CSS variables (defined in
        // index.css for :root and .dark) so every component that already
        // uses these tokens automatically adapts to dark mode — no need
        // to touch each component individually.
        void: {
          DEFAULT: 'rgb(var(--c-void) / <alpha-value>)',
          soft: 'rgb(var(--c-void-soft) / <alpha-value>)',
          surface: 'rgb(var(--c-void-surface) / <alpha-value>)',
          border: 'rgb(var(--c-void-border) / <alpha-value>)',
        },
        violet: {
          glow: '#6c63ff',
          deep: '#4b3fd9',
        },
        cyan: {
          glow: '#00b4d8',
        },
        coral: {
          glow: '#ff6b9d',
        },
        ink: {
          DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
          muted: 'rgb(var(--c-ink-muted) / <alpha-value>)',
          faint: 'rgb(var(--c-ink-faint) / <alpha-value>)',
        },
        // Dedicated dark palette for the intentionally-always-dark
        // "spotlight" sections (Work Experience, Projects, Education,
        // Certifications) — these stay dark regardless of the site-wide
        // light/dark toggle, so they use fixed values, not variables.
        dark: {
          bg: '#0a0a12',
          surface: '#15152a',
          border: '#2c2c55',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        logo: ['"Sora"', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(108,99,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.06) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgba(108,99,255,0.25), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(108,99,255,0.45)',
        'glow-cyan': '0 0 40px -10px rgba(0,180,216,0.4)',
        card: '0 12px 40px -16px rgba(20,20,43,0.16)',
      },
      dropShadow: {
        glow: '0 8px 24px rgba(108,99,255,0.25)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        blink: 'blink 1s step-end infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
