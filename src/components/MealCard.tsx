// src\components\MealCard.tsx

import { Text, Image, TouchableOpacity, View } from "react-native"
import { MealSummary } from "../types/meal"
import FavoriteBtn from "./FavoriteBtn"
import { useTheme } from "../context/ThemeContext"

interface Props {
  meal: MealSummary
  onPress: () => void
}

export default function MealCard({ meal, onPress }: Props) {
  const { styles } = useTheme()
  return (
    <TouchableOpacity onPress={onPress} style={[styles.mealCard, { flex: 1 }]}>
      <View>
        <Image source={{ uri: meal.strMealThumb }} style={styles.mealCardImage} />
        <View style={styles.mealCardBadge}>
          <FavoriteBtn idMeal={meal.idMeal} size={17} />
        </View>
      </View>
      <View style={styles.mealCardBody}>
        <Text style={[styles.strongText, { flex: 1 }]} numberOfLines={2}>
          {meal.strMeal}
        </Text>
      </View>
    </TouchableOpacity>
  )
}
