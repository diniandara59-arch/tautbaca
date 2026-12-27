/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FCF9F4',
          100: '#F7F1E8',
          200: '#EFE6D8',
          300: '#E3D5C1',
          400: '#D1BEA3',
        },
        brown: {
          300: '#B59E87',
          400: '#967C64',
          500: '#775E48',
          600: '#5E4632',
          700: '#483424',
          800: '#332317',
          900: '#23170E',
        },
        orange: {
          50: '#FDF3EC',
          100: '#F9E2D2',
          200: '#EFC2A4',
          500: '#B85426',
          600: '#9C441C',
          700: '#7D3514',
        },
        semantic: {
          success: '#466840',
          'success-bg': '#EBF2EA',
          warning: '#A86919',
          'warning-bg': '#FDF4E3',
          error: '#A43A2C',
          'error-bg': '#FAECE9',
          info: '#486074',
          'info-bg': '#ECEFF2',
        },
      },
      fontFamily: {
        serif: ['"Literata"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 1px 2px rgba(35, 23, 14, 0.04), 0 6px 20px rgba(35, 23, 14, 0.05)',
        'paper-md': '0 2px 6px rgba(35, 23, 14, 0.05), 0 12px 28px rgba(35, 23, 14, 0.08)',
        'paper-lg': '0 4px 12px rgba(35, 23, 14, 0.06), 0 22px 48px rgba(35, 23, 14, 0.12)',
        'focus-orange': '0 0 0 3px #EFC2A4',
        'focus-error': '0 0 0 3px rgba(164, 58, 44, 0.22)',
        'focus-success': '0 0 0 3px rgba(70, 104, 64, 0.22)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'pop-in': 'pop-in 0.24s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};
