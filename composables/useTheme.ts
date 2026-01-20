export const useTheme = () => {
  const isDarkMode = useState('isDarkMode', () => false)

  const toggleTheme = () => {
    isDarkMode.value = !isDarkMode.value
    applyTheme()
  }

  const applyTheme = () => {
    if (process.client) {
      if (isDarkMode.value) {
        document.documentElement.setAttribute('data-theme', 'dark')
      } else {
        document.documentElement.removeAttribute('data-theme')
      }
      localStorage.setItem('darkMode', String(isDarkMode.value))
    }
  }

  const initTheme = () => {
    if (process.client) {
      const saved = localStorage.getItem('darkMode')
      isDarkMode.value = saved === 'true'
      applyTheme()
    }
  }

  return {
    isDarkMode,
    toggleTheme,
    initTheme
  }
}
