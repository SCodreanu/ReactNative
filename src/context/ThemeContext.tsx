// src\context\ThemeContext.tsx

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { lightColors, darkColors, ThemeColors } from "../theme/tokens"
import { createStyles } from "../theme/styles"
import { loadThemeMode, saveThemeMode } from "../services/storage"

type ThemeMode = "light" | "dark"

interface ThemeContextValue {
  mode: ThemeMode
  colors: ThemeColors
  styles: ReturnType<typeof createStyles>
  toggleTheme: () => void
}

const defaultStyles = createStyles(lightColors)

const ThemeContext = createContext<ThemeContextValue>({
  mode: "light",
  colors: lightColors,
  styles: defaultStyles,
  toggleTheme: () => {}
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("light")

  useEffect(() => {
    loadThemeMode().then((saved) => {
      if (saved) setMode(saved)
    })
  }, [])

  function toggleTheme() {
    const next: ThemeMode = mode === "light" ? "dark" : "light"
    setMode(next)
    void saveThemeMode(next)
  }

  const colors = mode === "dark" ? darkColors : lightColors
  const styles = useMemo(() => createStyles(colors), [mode])

  return <ThemeContext.Provider value={{ mode, colors, styles, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
