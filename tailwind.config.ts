import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#ffffff',
        neon: {
          cyan: '#00ffff',
          blue: '#0000ff',
          coral: '#ff7f50',
          pink: '#ff69b4',
          glow1: '#82fff3',
          glow2: '#fcc474',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-neon-cyan': 'linear-gradient(135deg, #00ffff 0%, #0000ff 100%)',
        'gradient-neon-coral': 'linear-gradient(135deg, #ff7f50 0%, #ff69b4 100%)',
        'gradient-glow': 'linear-gradient(135deg, #82fff3 0%, #fcc474 100%)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(130, 255, 243, 0.5)',
        'glow-lg': '0 0 30px rgba(130, 255, 243, 0.8)',
        'glow-coral': '0 0 20px rgba(255, 127, 80, 0.5)',
      },
    },
  },
  plugins: [],
} satisfies Config;
