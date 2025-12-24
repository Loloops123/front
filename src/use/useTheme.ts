import { onMounted, ref } from 'vue'

export function useTheme() {
  const isDark = ref(false)

  const toggleTheme = () => {
    isDark.value = !isDark.value
    updateDOM()
  }

  const updateDOM = () => {
    const html = document.documentElement

    if (isDark.value) {
      html.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      html.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  onMounted(() => {
    const userTheme = localStorage.getItem('theme')
    const systemPrefersDark = globalThis.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches

    if (userTheme === 'dark' || (!userTheme && systemPrefersDark)) {
      isDark.value = true
      document.documentElement.classList.add('dark')
    } else {
      isDark.value = false
      document.documentElement.classList.remove('dark')
    }
  })

  return { isDark, toggleTheme }
}
