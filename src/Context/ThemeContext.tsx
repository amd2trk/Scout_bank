"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

const ThemeContext = createContext<{ active: boolean; toggle: () => void } | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false)
  const toggle = () => setActive(prev => !prev)

  useEffect(() => {
    document.documentElement.dataset.theme = active ? "guides" : "navy"
  }, [active])

  return (
    <ThemeContext.Provider value={{ active, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used inside ThemeProvider")
  return context
}