// ============================================================
// app/+not-found.tsx  → CATCH-ALL ROUTE
// ============================================================
//
// 📚 CONCEPT: +not-found
//
// The +not-found file is a SPECIAL Expo Router convention.
// It's automatically shown whenever a user navigates to a
// URL that doesn't match any file in your app/ directory.
//
// Examples that would show this screen:
//   /some-random-page
//   /category/nonexistent-id (if not handled)
//   /this-does-not-exist
//
// The "+" prefix is how Expo Router identifies special files:
//   +not-found.tsx  → 404 handler
//   +html.tsx       → HTML template for web
//
// 📚 CONCEPT: MIDDLEWARE AND ROUTE PROTECTION
// In Expo Router, "middleware" means logic that runs BEFORE
// a route renders. We implement this via:
//   1. Layout files (_layout.tsx) with guards
//   2. Redirect components
//   3. The middleware.ts file (for server-side)
//
// Route protection pattern:
//   ✅ (tabs)/_layout.tsx checks: if (!user) → redirect to /login
//   ✅ (auth)/_layout.tsx checks: if (user) → redirect to /home
//   ✅ This file catches everything else → show 404
// ============================================================

import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🗺️</Text>
      <Text style={styles.code}>404</Text>
      <Text style={styles.title}>Page Not Found</Text>
      <Text style={styles.subtitle}>
        This route doesn't exist in Expo Router's file-based system.{"\n"}
        Only files in the app/ folder become valid routes!
      </Text>

      <View style={styles.hint}>
        <Text style={styles.hintTitle}>📚 How Expo Router works:</Text>
        <Text style={styles.hintText}>• app/index.tsx → /</Text>
        <Text style={styles.hintText}>• app/home.tsx → /home</Text>
        <Text style={styles.hintText}>• app/category/[id].tsx → /category/any-id</Text>
        <Text style={styles.hintText}>• app/(auth)/login.tsx → /login</Text>
        <Text style={styles.hintText}>• app/+not-found.tsx → everything else ← you are here</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.replace("/home")}>
        <Text style={styles.buttonText}>← Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: "#F0F0F8",
    alignItems: "center", justifyContent: "center",
    padding: 32, gap: 16,
  },
  emoji: { fontSize: 64 },
  code: { fontSize: 72, fontWeight: "900", color: "#FF4E8E", lineHeight: 80 },
  title: { fontSize: 26, fontWeight: "900", color: "#1F1235" },
  subtitle: { fontSize: 15, color: "#6B7280", textAlign: "center", lineHeight: 22 },
  hint: {
    backgroundColor: "#FFFFFF", borderRadius: 16, padding: 20, gap: 6,
    width: "100%", marginTop: 8,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  hintTitle: { fontSize: 14, fontWeight: "700", color: "#374151", marginBottom: 4 },
  hintText: { fontSize: 13, color: "#6B7280", fontFamily: "monospace" },
  button: {
    backgroundColor: "#FF4E8E", borderRadius: 16, padding: 16, paddingHorizontal: 32,
    marginTop: 8,
  },
  buttonText: { color: "#FFF", fontWeight: "800", fontSize: 16 },
});
