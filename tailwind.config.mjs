/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#36454F',
          light: '#4A5D6A',
          dark: '#253037',
          50: '#F4F6F7',
          100: '#E3E8EB',
        },
        creme: {
          DEFAULT: '#F5DEB3',
          light: '#FAF0DC',
          lighter: '#FDF8EE',
          dark: '#E6C68A',
        },
        warm: {
          white: '#FCFBF7',
          beige: '#F5F2EB',
          gray: '#64748B',
          border: '#E5E0D5',
        },
        status: {
          success: '#2E7D32',
          'success-bg': '#EDF7ED',
          error: '#C62828',
          'error-bg': '#FDECEA',
          warning: '#B45309',
          'warning-bg': '#FEF3C7',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(54, 69, 79, 0.06)',
        card: '0 10px 30px -5px rgba(54, 69, 79, 0.08)',
      },
    },
  },
  plugins: [],
};
