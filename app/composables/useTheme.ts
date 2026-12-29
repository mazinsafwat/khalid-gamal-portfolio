export function useTheme() {
  const dark = useState('theme-dark', () => false)
  function toggle() {
    dark.value = !dark.value
    document.documentElement.classList.toggle('dark', dark.value)
    localStorage.setItem('kg-theme', dark.value ? 'dark' : 'light')
  }
  return { dark, toggle }
}
