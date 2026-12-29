import type { Locale } from '~/data/portfolio'

export default defineNuxtPlugin(() => {
  const locale = useState<Locale>('locale', () => 'en')
  if (localStorage.getItem('kg-locale') === 'ar') {
    locale.value = 'ar'
    document.documentElement.lang = 'ar'
    document.documentElement.dir = 'rtl'
  }
  const dark = useState('theme-dark', () => false)
  dark.value = document.documentElement.classList.contains('dark')
})
