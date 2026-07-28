// ============================================================
// app/(auth)/_layout.tsx  ← AUTH GROUP LAYOUT
// ============================================================
//
// 📚 CONCEPT: ROUTE GROUPS — The (parentheses) trick!
//
// A folder with PARENTHESES like (auth) is a "Route Group".
// Route groups are INVISIBLE in the URL.
//
// WITH route groups:
//   app/(auth)/login.tsx    → /login   (no "(auth)" in URL!)
//   app/(auth)/register.tsx → /register
//
// WHY USE ROUTE GROUPS?
// 1. ORGANIZATION: Group related files together
// 2. SHARED LAYOUTS: All files in (auth) share THIS layout
// 3. PROTECTED ROUTES: Apply auth checks to entire group
// 4. DIFFERENT NAVIGATORS: (auth) uses Stack, (tabs) uses Tabs
//
// 📚 CONCEPT: PROTECTED ROUTES (AUTH GUARD)
// If the user IS already logged in, redirect them AWAY from
// auth screens to the main app. This is the "inverse guard".
// ============================================================

import { Stack, Redirect } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { View, ActivityIndicator } from "react-native";

export default function AuthLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#F0F0F8", alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#FF4E8E" />
      </View>
    );
  }

  // PROTECTED ROUTE: Already logged in? Send to main app.
  if (user) {
    return <Redirect href="/home" />;
  }

  // Not logged in → show auth screens
  return (
    <Stack screenOptions={{ headerShown: false, animation: "fade" }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
    </Stack>
  );
}
