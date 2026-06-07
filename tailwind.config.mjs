/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Identité « Soin & Sérénité » — confiance médicale, accessible
        primary: '#0E4D64',        // Bleu pétrole médical
        'primary-light': '#15677F',
        accent: '#FF6B4A',         // Corail (CTA)
        'accent-dark': '#E85535',  // Corail foncé (hover)
        medical: '#2BB673',        // Vert santé (support)
        'medical-dark': '#1E9A5F',
        surface: '#F7FAFB',        // Blanc frais (fond)
        ink: '#1B2B33',            // Encre (texte)
      },
      fontFamily: {
        sans: ['Lexend', 'system-ui', 'sans-serif'],
        heading: ['Lexend', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(14, 77, 100, 0.12)',
        card: '0 8px 30px -8px rgba(14, 77, 100, 0.15)',
      },
    },
  },
  plugins: [],
};
