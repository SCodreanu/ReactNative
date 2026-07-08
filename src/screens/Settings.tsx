import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { ScrollView, Switch, Text, View } from "react-native"
import { useAuth } from "../context/AuthContext"
import { useTheme } from "../context/ThemeContext"
import { spacing } from "../theme/tokens"
import Avatar from "../components/Avatar"

export default function Settings() {
  const { user } = useAuth()
  const { styles, colors, mode, toggleTheme } = useTheme()
  if (!user) return null

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeAreaView}>
        <ScrollView contentContainerStyle={[styles.scrollView, { paddingTop: spacing.xxl }]}>
          <View style={{ alignItems: "center", gap: spacing.md }}>
            <Avatar uri={user.avatarUri} size={112} />
            <View style={{ alignItems: "center" }}>
              <Text style={styles.subtitle}>Account</Text>
              <Text style={styles.title}>{user.name}</Text>
              <Text style={[styles.text, { color: colors.textSecondary, marginTop: 2 }]}>{user.email}</Text>
            </View>
          </View>

          <View style={[styles.containerDashed, { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.xl }]}>
            <Text style={styles.strongText}>Dark mode</Text>
            <Switch
              value={mode === "dark"}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.surface}
              accessibilityLabel="Toggle dark mode"
              accessibilityRole="switch"
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

