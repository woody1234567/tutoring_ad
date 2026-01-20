export const useLanguage = () => {
  const currentLang = useState('currentLang', () => 'en')

  const toggleLanguage = () => {
    currentLang.value = currentLang.value === 'en' ? 'zh' : 'en'
  }

  return {
    currentLang,
    toggleLanguage
  }
}
