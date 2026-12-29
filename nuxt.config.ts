import tailwindcss from '@tailwindcss/vite'
import { PortfolioPreset } from './app/theme'

const themeInit = `(function(){try{var t=localStorage.getItem('kg-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark');var l=localStorage.getItem('kg-locale');if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl'}}catch(e){}})()`

export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  modules: ['@primevue/nuxt-module'],
  css: ['~/assets/css/main.css', 'primeicons/primeicons.css'],
  vite: { plugins: [tailwindcss()] },
  primevue: {
    options: {
      ripple: true,
      theme: {
        preset: PortfolioPreset,
        options: { darkModeSelector: '.dark', cssLayer: { name: 'primevue', order: 'theme, base, primevue, components, utilities' } },
      },
    },
  },
  app: {
    head: {
      title: 'Khalid Gamal — Flutter Developer',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
      script: [{ innerHTML: themeInit }],
    },
  },
})
