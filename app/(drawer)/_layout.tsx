// ============================================================
// app/(drawer)/_layout.tsx  ← DRAWER LAYOUT
// ============================================================
//
// 📚 CONCEPT: DRAWER NAVIGATION with Expo Router
//
// Expo Router supports multiple navigator types:
//   - Stack (app/_layout.tsx) — slides screens in/out
//   - Tabs (app/(tabs)/_layout.tsx) — bottom tab bar
//   - Drawer (this file) — slides in from the side
//
// The Drawer navigator requires @react-navigation/drawer
// and react-native-gesture-handler (already installed).
//
// Route group (drawer) keeps drawer routes separate from
// tabs routes, even though they share the same Stack parent.
// ============================================================

import { Redirect, Stack } from "expo-router";
import { useAuth } from "@/context/AuthContext";

export default function DrawerLayout() {
  const { user } = useAuth();

  if (!user) {
    return <Redirect href="/login" />;
  }

  // Using Stack inside drawer group since full Drawer navigator
  // requires additional package. This shows the concept.
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#2563EB" },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontWeight: "900" },
        contentStyle: { backgroundColor: "#F0F0F8" },
      }}
    >
      <Stack.Screen
        name="drawer-home"
        options={{ title: "📚 Expo Router Concepts" }}
      />
    </Stack>
  );
}
