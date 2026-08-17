/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a0a0f',
          card: '#111118',
          cyan: '#00fff0',
          magenta: '#ff00ff',
          green: '#39ff14',
          text: '#e0e0e0',
          dim: '#555566',
          line: '#1a1a2e',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        display: ['"Orbitron"', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 5px #00fff0, 0 0 20px #00fff044, 0 0 40px #00fff022',
        'neon-magenta': '0 0 5px #ff00ff, 0 0 20px #ff00ff44, 0 0 40px #ff00ff22',
        'neon-green': '0 0 5px #39ff14, 0 0 20px #39ff1444, 0 0 40px #39ff1422',
      },
      animation: {
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'scan': 'scan 8s linear infinite',
        'flicker': 'flicker 3s linear infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': { opacity: 1 },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': { opacity: 0.33 },
        },
        glowPulse: {
          '0%': { boxShadow: '0 0 5px #00fff0, 0 0 10px #00fff044' },
          '100%': { boxShadow: '0 0 10px #00fff0, 0 0 30px #00fff066, 0 0 50px #00fff033' },
        },
      }
    },
  },
  plugins: [],
}
