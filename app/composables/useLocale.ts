import type { Locale } from '~/data/portfolio'

export function useLocale() {
  const locale = useState<Locale>('locale', () => 'en')
  function toggle() {
    locale.value = locale.value === 'en' ? 'ar' : 'en'
    document.documentElement.lang = locale.value
    document.documentElement.dir = locale.value === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('kg-locale', locale.value)
  }
  return { locale, toggle }
}
