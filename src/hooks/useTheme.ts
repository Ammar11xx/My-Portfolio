import { useContext } from 'react'
import { ThemeContext } from '../context/theme'
import type { ThemeContextValue } from '../context/theme'

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return context
}
