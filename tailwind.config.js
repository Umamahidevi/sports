/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#08070C',
        ink: '#0C0B12',
        surface: '#14121D',
        surface2: '#1C1929',
        line: '#2A2640',
        magenta: '#FF2E63',
        cyan: '#2DE2E6',
        gold: '#FFC857',
        mist: '#9A96AB',
        ghost: '#F2F0F7',
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        ultra: '0.35em',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(255,46,99,0.55)',
        'glow-cyan': '0 0 40px -8px rgba(45,226,230,0.5)',
        card: '0 24px 60px -24px rgba(0,0,0,0.8)',
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'accent-gradient': 'linear-gradient(110deg, #FF2E63 0%, #2DE2E6 100%)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(400%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        riseIn: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        scan: 'scan 4s linear infinite',
        pulseGlow: 'pulseGlow 2.6s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        riseIn: 'riseIn 0.7s cubic-bezier(0.22,1,0.36,1) forwards',
      },
    },
  },
  plugins: [],
}
