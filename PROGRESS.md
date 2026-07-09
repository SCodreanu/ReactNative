# Project Progress & Roadmap

This document tracks the development progress and architectural milestones for the Italian Meals application.

---

## Completed Milestones

### 1. Core Architecture & State

- [x] **Layered Architecture:** Separated UI screens from core logic using dedicated services (`mealsApi.ts`, `storage.ts`).
- [x] **Global Favorites State:** Implemented `FavoritesContext` to synchronize favorited items with persistent local storage.
- [x] **Custom Hooks & Optimization:** Created `useMeals` to manage global data fetching, utilizing `useCallback` to completely eliminate infinite re-render loops.

### 2. Screens & UI System

- [x] **Home Screen:** Integrated a dynamic list displaying available Italian recipes.
- [x] **Details Screen (Base):** Implemented the standard recipe view displaying ingredients and instructions.
- [x] **Favorites Screen:** Added a dedicated view featuring automated data filtering and a custom layout for empty states.
- [x] **Design Tokens & Style Refactor:** Centralized `colors`, `spacing`, and `borderRadius` into a unified layout system, removing all inline styling.
- [x] **Reusable Components:** Created a production-ready `<Button />` with automatic touch-feedback, as well as standalone reusable `MealCard` and status components.

### 3. Authentication & Access Control

- [x] **Mock Login:** Controlled form (`email`/`password`) validated against a mock user array in `services/auth.ts`, with inline error handling for invalid credentials.
- [x] **Session Persistence:** `AuthContext` stores the logged-in user in `AsyncStorage` (`app:v1:user`) and restores the session on app boot.
- [x] **Route Guarding:** Stack screens conditionally rendered via `if: useIsSignedIn` / `useIsSignedOut`, redirecting unauthenticated users to Login.

### 4. Theming & Accessibility

- [x] **Light/Dark Mode:** `ThemeContext` generates styles dynamically via `createStyles(colors)`, persists the chosen mode in `AsyncStorage` (`app:v1:theme`), and themes React Navigation's own header/chrome.
- [x] **Accessibility:** Added `accessibilityRole`/`accessibilityLabel` to interactive elements (favorite toggle, avatar/settings entry point, theme switch).

### 5. Deep Linking

- [ ] **Recipe Deep Link:** Path configured in `App.tsx` linking config, opens the Details screen directly from `exp://<IP>:8081/--/<path>`.

### 6. Search & Filtering

- [ ] **Text Filter:** Controlled `TextInput` filtering the meal list in memory.

---

## Google Doc – Screenshot Log

Screenshot log condiviso per i lab 13–22: [https://docs.google.com/document/d/1RXdJJVh4GlMYAngYksM9MLcUvdgkYoO3lizdgMCK36Y/edit]

---

## App Screenshots

| Screen    | Status  | Screenshot                                                                                                                       |
| --------- | ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Login     | ✅ / 🚧 | ![Login (1)](docs/screenshots/login-1.png) ![Login (2)](docs/screenshots/login-2.png) ![Login (3)](docs/screenshots/login-3.png) |
| Home      | ✅ / 🚧 | ![Home (1)](docs/screenshots/home-1.png) ![Home (2)](docs/screenshots/home-2.png)                                                |
| Details   | ✅ / 🚧 | ![Details (1)](docs/screenshots/details-1.png) ![Details (2)](docs/screenshots/details-2.png)                                    |
| Favorites | ✅ / 🚧 | ![Favorites (1)](docs/screenshots/favorites-1.png) ![Favorites (2)](docs/screenshots/favorites-2.png)                            |
| Settings  | ✅ / 🚧 | ![Settings](docs/screenshots/settings.png)                                                                                       |
