let storedTheme = null
try {
  storedTheme = localStorage.getItem('theme')
} catch {}
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

const theme = (storedTheme === 'light' || storedTheme === 'dark')
  ? storedTheme
  : (prefersDark ? 'dark' : 'light')

document.documentElement.classList.add(theme)
