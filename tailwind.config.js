/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },
    extend: {
      colors: {
        brand: {
          peach: '#FFB7A5',
          'peach-dark': '#f5a893',
          dark: '#000000',
          dark2: '#1A1A1A',
          dark3: '#111111',
          text: '#F5F5F5',
          muted: '#999999',
        }
      },
      fontFamily: {
        'heading': ['Montserrat', 'sans-serif'],
        'display': ['Bebas Neue', 'Impact', 'sans-serif'],
        'body': ['Montserrat', '-apple-system', 'BlinkMacSystemFont', "Segoe UI", "Noto Sans", 'Helvetica', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 8vw, 7rem)', { lineHeight: '0.95', fontWeight: '900' }],
        'display-lg': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1', fontWeight: '800' }],
        'display-md': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', fontWeight: '700' }],
        'section-title': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.2', fontWeight: '700' }],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-up-delay-1': 'fadeUp 0.8s ease-out 0.1s forwards',
        'fade-up-delay-2': 'fadeUp 0.8s ease-out 0.2s forwards',
        'fade-up-delay-3': 'fadeUp 0.8s ease-out 0.3s forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'slide-right': 'slideRight 0.8s ease-out forwards',
        'counter': 'counter 2s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          'from': {
            'box-shadow': '0 0 20px rgba(255, 183, 165, 0.3)',
            'text-shadow': '0 0 10px rgba(255, 183, 165, 0.5)'
          },
          'to': {
            'box-shadow': '0 0 30px rgba(255, 183, 165, 0.6)',
            'text-shadow': '0 0 20px rgba(255, 183, 165, 0.8)'
          }
        },
        fadeUp: {
          'from': { opacity: '0', transform: 'translateY(40px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          'from': { opacity: '0', transform: 'scale(0.9)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
        slideRight: {
          'from': { opacity: '0', transform: 'translateX(-40px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },
      boxShadow: {
        'brand': '0 10px 25px rgba(255, 183, 165, 0.12)',
        'brand-lg': '0 20px 50px rgba(255, 183, 165, 0.22)',
        'brand-xl': '0 30px 75px rgba(255, 183, 165, 0.32)',
      },
      transitionDuration: {
        '400': '400ms',
      }
    },
  },
  plugins: [],
};
