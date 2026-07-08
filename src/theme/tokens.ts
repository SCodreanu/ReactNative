// src\theme\tokens.ts

export const lightColors = {
  error: "#B3261E",
  primary: "#B5451B",
  primaryDark: "#7A2E10",
  accent: "#2A6F6F",
  background: "#FAF3E8",
  surface: "#FFFFFF",
  textPrimary: "#2B211C",
  textSecondary: "#8A776B",
  textLight: "#ffffff",
  border: "#E8DCC8"
}

export const darkColors = {
  error: "#E5766A",
  primary: "#E07A45",
  primaryDark: "#F3B78D",
  accent: "#5FBFBF",
  background: "#1C1512",
  surface: "#2A211C",
  textPrimary: "#F3ECE4",
  textSecondary: "#B3A499",
  textLight: "#1C1512",
  border: "#3D322B"
}

export type ThemeColors = typeof lightColors

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 18,
  xl: 26,
  xxl: 36
}

export const borderRadius = {
  sm: 8,
  md: 14,
  lg: 20,
  round: 100
}
