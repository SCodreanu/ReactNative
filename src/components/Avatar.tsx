// src/components/Avatar.tsx - adattato da lab 07

import { Image, Text, View } from "react-native"
import { useTheme } from "../context/ThemeContext"
import { useState } from "react"

export default function Avatar({ uri, size = 48 }: { uri: string; size?: number }) {
  const [failed, setFailed] = useState(false)
  const { colors } = useTheme()
  const radius = size / 2

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: colors.primary
      }}
    >
      {failed ? (
        <Text style={{ textAlign: "center", lineHeight: size }}>?</Text>
      ) : (
        <Image
          source={{ uri }}
          style={{ width: size, height: size }}
          onError={() => setFailed(true)}
          accessibilityLabel="Avatar utente"
        />
      )}
    </View>
  )
}

