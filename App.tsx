// App.tsx

import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createStaticNavigation, useNavigation, DefaultTheme, DarkTheme } from "@react-navigation/native"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { TouchableOpacity } from "react-native"
import { FavoritesProvider } from "./src/context/FavoritesContext"
import { AuthProvider, useAuth } from "./src/context/AuthContext"
import { ThemeProvider, useTheme } from "./src/context/ThemeContext"
import Home from "./src/screens/Home"
import Details from "./src/screens/Details"
import Favorites from "./src/screens/Favorites"
import Settings from "./src/screens/Settings"
import Login from "./src/screens/Login"
import LogoutButton from "./src/components/LogoutButton"
import LoadingView from "./src/components/LoadingView"
import Avatar from "./src/components/Avatar"

const useIsSignedIn = () => {
  const { user } = useAuth()
  return !!user
}

const useIsSignedOut = () => {
  return !useIsSignedIn()
}

function HeaderLeft() {
  const navigation = useNavigation<any>()
  const { user } = useAuth()
  if (!user) return null

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("Settings")}
      accessibilityRole="button"
      accessibilityLabel="Open settings"
      style={{ marginRight: 10 }}
    >
      <Avatar uri={user.avatarUri} size={32} />
    </TouchableOpacity>
  )
}

const Stack = createNativeStackNavigator({
  screens: {
    Home: {
      if: useIsSignedIn,
      screen: Home,
      linking: { path: "home" },
      options: {
        title: "Italian Meals",
        headerLeft: () => <HeaderLeft />,
        headerRight: () => <LogoutButton />
      }
    },
    Favorites: {
      if: useIsSignedIn,
      screen: Favorites,
      linking: { path: "favorites" },
      options: {
        title: "Your Favorites",
        headerLeft: () => <HeaderLeft />,
        headerRight: () => <LogoutButton />
      }
    },
    Details: {
      if: useIsSignedIn,
      screen: Details,
      linking: { path: "details/:id" },
      options: { title: "Recipe" }
    },
    Settings: {
      if: useIsSignedIn,
      screen: Settings,
      linking: { path: "settings" }
    },
    Login: {
      if: useIsSignedOut,
      screen: Login,
      linking: { path: "login" }
    }
  }
})

const linking = { prefixes: ["italianmealsapp://"] }

const Navigation = createStaticNavigation(Stack)

export default function App() {
  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <ThemeProvider>
        <AuthProvider>
          <FavoritesProvider>
            <NavigationGuard />
          </FavoritesProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  )
}

function NavigationGuard() {
  const { isLoading } = useAuth()
  const { mode, colors } = useTheme()

  // If the app is still loading the user session from local storage, prevent rendering the navigator.
  // This prevents deep linking from failing when checking protected routes during boot.
  if (isLoading) {
    return <LoadingView />
  }

  // Theme React Navigation's own chrome (header background, back arrow, title, screen background)
  // so it follows dark/light mode too, not just the content inside each screen.
  const navTheme = {
    ...(mode === "dark" ? DarkTheme : DefaultTheme),
    colors: {
      ...(mode === "dark" ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.accent
    }
  }

  return <Navigation theme={navTheme} linking={linking} />
}