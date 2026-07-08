// src\theme\styles.ts

import { StyleSheet } from "react-native"
import { ThemeColors, spacing, borderRadius } from "./tokens"

export const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safeAreaView: {
      flex: 1,
      backgroundColor: colors.background
  },
  flatList: {
    padding: spacing.lg,
    gap: spacing.md
  },
  scrollView: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.md
  },
  centeredContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
    gap: spacing.md
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "stretch",
    padding: spacing.lg,
    gap: spacing.lg
  },
  containerDashed: {
    alignItems: "stretch",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.md,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2
  },
  filtersContainer: {
    flexDirection: "row",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.xl
  },
  mealCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2
  },
  mealCardImage: {
    width: "100%",
    height: 150
  },
  mealCardBody: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md
  },
  mealCardBadge: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.round,
    width: 34,
    height: 34,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2
  },
  gridRow: {
    gap: spacing.md
  },
  button: {
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.xxl,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.primary,
    alignSelf: "center",
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 3
  },
  buttonText: {
    color: colors.textLight,
    textAlign: "center",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.8,
    textTransform: "uppercase"
  },
  filter: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.xs,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
    alignSelf: "center"
  },
  filterFilled: {
    borderBottomColor: colors.primary
  },
  filterOutlined: {
    borderBottomColor: "transparent"
  },
  title: {
    marginBottom: 6,
    color: colors.primaryDark,
    fontWeight: "800",
    textAlign: "center",
    fontSize: 26,
    letterSpacing: -0.4
  },
  subtitle: {
    marginBottom: 8,
    color: colors.accent,
    fontWeight: "700",
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: "uppercase"
  },
  strongText: {
    color: colors.textPrimary,
    fontWeight: "700",
    fontSize: 15
  },
  text: {
    color: colors.textSecondary,
    textAlign: "center",
    fontWeight: "600",
    fontSize: 13
  },
  textLight: {
    color: colors.primaryDark,
    textAlign: "center",
    fontWeight: "700",
    fontSize: 13
  },
  avatar: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    borderWidth: 3,
    height: 108,
    width: 108
  },
  form: {
    justifyContent: "flex-start",
    alignItems: "stretch",
    gap: spacing.md
  },
  label: {
    color: colors.primaryDark,
    fontWeight: "700",
    fontSize: 13,
    letterSpacing: 0.8,
    textTransform: "uppercase"
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1.5,
    borderRadius: borderRadius.md,
    padding: spacing.md
  },
  textArea: {
    minHeight: 100
  },
  inputError: {
    borderColor: colors.error,
    backgroundColor: "#FBEAEA"
  },
  errorText: {
    color: colors.error,
    fontSize: 13,
    fontWeight: "700"
  },
  statusText: {
    textAlign: "center",
    fontWeight: "bold"
  }
  })
