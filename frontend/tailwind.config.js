/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'deep-space': '#0A0A1A',
        'cosmic-purple': '#6C3DE8',
        'electric-cyan': '#00D4FF',
        'stellar-violet': '#9B5DE5',
        'data-green': '#39FF9A',
        'warm-white': '#F0EEFF',
        'muted-lavender': '#A89BC8',
        'card-surface': '#111128',
        'glass-border': 'rgba(108, 61, 232, 0.25)',
      },
      fontFamily: {
        'display': ['"Space Grotesk"', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'monospace'],
        'eyebrow': ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-slow': 'float 12s ease-in-out infinite reverse',
        'orbit': 'orbit 22s linear infinite',
        'orbit-reverse': 'orbit-reverse 26s linear infinite',
        'marquee': 'marquee 35s linear infinite',
        'marquee-reverse': 'marquee-reverse 35s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'cyan-glow': 'cyanGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        orbit: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'orbit-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(108,61,232,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(108,61,232,0.75)' },
        },
        cyanGlow: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(0,212,255,0.2)' },
          '50%': { boxShadow: '0 0 35px rgba(0,212,255,0.6)' },
        },
      },
      backgroundImage: {
        'cosmic-gradient': 'linear-gradient(135deg, #0A0A1A 0%, #120E2E 50%, #080B1E 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(17, 17, 40, 0.8) 0%, rgba(10, 10, 26, 0.9) 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(108, 61, 232, 0.12) 0%, rgba(0, 212, 255, 0.05) 100%)',
        'glow-conic': 'conic-gradient(from 180deg at 50% 50%, #6C3DE8 0deg, #00D4FF 120deg, #9B5DE5 240deg, #6C3DE8 360deg)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
