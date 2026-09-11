/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './app/components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0A0C',
        surface: '#121216',
        surfaceHigh: '#18181F',
        border: 'rgba(255,255,255,0.08)',
        borderActive: 'rgba(56,189,248,0.35)',
        primary: '#38BDF8',
        primaryLight: '#4DA6FF',
        onPrimary: '#082F49',
        safe: '#10B981',
        warn: '#F59E0B',
        danger: '#EF4444',
        textMuted: '#71717A',
        textDim: '#52525B',
      },
      fontFamily: {
        headline: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        code: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        card: '8px',
        drawer: '12px',
      },
      boxShadow: {
        glow: '0 0 20px -5px rgba(56,189,248,0.15)',
        glowStrong: '0 0 16px rgba(56,189,248,0.4)',
      },
    },
  },
  plugins: [],
};
