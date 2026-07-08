// src\components\FavoriteBtn.tsx

import { Pressable, Text } from "react-native"
import { useFavorites } from "../context/FavoritesContext"
import { useTheme } from "../context/ThemeContext"

interface Props {
  idMeal: string
  size?: number
}

export default function FavoriteBtn({ idMeal, size = 24 }: Props) {
  const { favoriteIds, toggleFavorite } = useFavorites()
  const { colors } = useTheme()
  const active = favoriteIds.includes(idMeal)

  return (
    <Pressable onPress={() => toggleFavorite(idMeal)}>
      <Text style={{ fontSize: size, color: colors.accent }} accessibilityRole="button" accessibilityLabel="Add to favorites">
        {active ? "♥" : "♡"}
      </Text>
    </Pressable>
  )
}
