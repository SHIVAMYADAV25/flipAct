// ============================================================
// app/(drawer)/drawer-home.tsx
// ============================================================
//
// Educational reference screen covering all Expo Router
// concepts taught in this project.
// ============================================================

import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
} from "react-native";
import { router } from "expo-router";

const CONCEPTS = [
  {
    emoji: "📁",
    title: "File-Based Routing",
    desc: "Every file in app/ becomes a route automatically. No route registration needed. The file structure IS the route structure.",
    examples: ["app/index.tsx → /", "app/home.tsx → /home", "app/game/play.tsx → /game/play"],
  },
  {
    emoji: "🔵",
    title: "Static Routes",
    desc: "Routes with fixed, predictable URLs. The filename becomes the URL directly.",
    examples: ["app/game/play.tsx → /game/play (always)", "app/game/result.tsx → /game/result (always)"],
  },
  {
    emoji: "🔄",
    title: "Dynamic Routes [id]",
    desc: "Square brackets create a route that matches ANY value. One file handles infinite URLs!",
    examples: ["app/category/[id].tsx → /category/animals", "app/category/[id].tsx → /category/sports", "app/category/[id].tsx → /category/anything"],
  },
  {
    emoji: "📂",
    title: "Route Groups (auth)",
    desc: "Folders with parentheses are INVISIBLE in URLs. Used for organization and shared layouts.",
    examples: ["app/(auth)/login.tsx → /login (not /auth/login)", "app/(tabs)/home.tsx → /home (not /tabs/home)"],
  },
  {
    emoji: "🏗️",
    title: "_layout.tsx & Nested Layouts",
    desc: "Each folder can have a _layout.tsx that wraps all screens inside it. Layouts nest inside each other.",
    examples: ["app/_layout.tsx (root Stack)", "  └── app/(tabs)/_layout.tsx (Tabs)", "       └── app/(tabs)/home.tsx (Screen)"],
  },
  {
    emoji: "🛡️",
    title: "Protected Routes",
    desc: "Route guards implemented in _layout.tsx files. Check auth state and redirect accordingly.",
    examples: ["(tabs)/_layout → !user → redirect /login", "(auth)/_layout → user → redirect /home"],
  },
  {
    emoji: "🗂️",
    title: "Tabs & Drawer Navigation",
    desc: "Different navigator types for different UX patterns. Tabs = bottom bar, Drawer = slide-in menu.",
    examples: ["<Tabs> in (tabs)/_layout.tsx", "<Drawer> in (drawer)/_layout.tsx"],
  },
  {
    emoji: "❓",
    title: "+not-found",
    desc: "Special file that catches ALL unknown routes. Like a 404 page. The + prefix marks special files.",
    examples: ["app/+not-found.tsx handles any URL that doesn't match", "Navigate to /fake-route to see it!"],
  },
  {
    emoji: "🌅",
    title: "Splash Screens & App Icons",
    desc: "Configured in app.json. SplashScreen.preventAutoHideAsync() keeps splash visible until fonts load.",
    examples: ["app.json → splash.image", "app.json → icon", "SplashScreen.hideAsync() after fonts ready"],
  },
];

export default function DrawerHomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.intro}>
        This game demonstrates every major Expo Router concept. Tap any concept to learn more.
      </Text>

      {CONCEPTS.map((concept, i) => (
        <View key={i} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardEmoji}>{concept.emoji}</Text>
            <Text style={styles.cardTitle}>{concept.title}</Text>
          </View>
          <Text style={styles.cardDesc}>{concept.desc}</Text>
          <View style={styles.examples}>
            {concept.examples.map((ex, j) => (
              <Text key={j} style={styles.example}>
                {ex}
              </Text>
            ))}
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.homeBtn} onPress={() => router.replace("/home")}>
        <Text style={styles.homeBtnTxt}>← Back to Game</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F0F8" },
  content: { padding: 20, gap: 16, paddingBottom: 40 },
  intro: { fontSize: 15, color: "#6B7280", lineHeight: 22, textAlign: "center", marginBottom: 8 },
  card: {
    backgroundColor: "#FFFFFF", borderRadius: 16, padding: 18, gap: 10,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  cardEmoji: { fontSize: 28 },
  cardTitle: { fontSize: 17, fontWeight: "800", color: "#1F1235", flex: 1 },
  cardDesc: { fontSize: 14, color: "#374151", lineHeight: 20 },
  examples: {
    backgroundColor: "#F3F4F6", borderRadius: 10, padding: 12, gap: 4,
  },
  example: { fontSize: 12, color: "#4B5563", fontFamily: "monospace" },
  homeBtn: {
    backgroundColor: "#FF4E8E", borderRadius: 16, padding: 16,
    alignItems: "center", marginTop: 8,
  },
  homeBtnTxt: { color: "#FFF", fontWeight: "800", fontSize: 16 },
});
