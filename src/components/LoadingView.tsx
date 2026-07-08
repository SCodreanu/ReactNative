// src\components\LoadingView.tsx

import { ActivityIndicator, View } from "react-native"
import { useTheme } from "../context/ThemeContext"

export default function LoadingView() {
  const { styles, colors } = useTheme()
  return (
    <View style={styles.centeredContainer}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  )
}
