// ============================================================
// app/(tabs)/settings.tsx  → STATIC ROUTE: "/settings"
// ============================================================

import {
  View, Text, TouchableOpacity, StyleSheet,
  Switch, ScrollView, Alert,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";

export default function SettingsScreen() {
  const { user, signOut } = useAuth();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: () => {
          signOut();
          // After signOut, (tabs)/_layout.tsx detects no user
          // and redirects to /login automatically!
          router.replace("/login");
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile */}
      <View style={styles.profile}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{user?.avatar}</Text>
        </View>
        <View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.meta}>Playing as host</Text>
        </View>
      </View>

      <Text style={styles.section}>PREFERENCES</Text>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>🔊  Sound Effects</Text>
        <Switch
          value={soundEnabled}
          onValueChange={setSoundEnabled}
          trackColor={{ true: "#FF4E8E", false: "#E5E7EB" }}
          thumbColor="#FFF"
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>📳  Haptic Feedback</Text>
        <Switch
          value={hapticsEnabled}
          onValueChange={setHapticsEnabled}
          trackColor={{ true: "#FF4E8E", false: "#E5E7EB" }}
          thumbColor="#FFF"
        />
      </View>

      <Text style={styles.section}>DEVELOPER</Text>

      {/* 📚 CONCEPT: Demonstrating +not-found route */}
      <TouchableOpacity
        style={styles.devRow}
        onPress={() => router.push("/this-route-does-not-exist" as any)}
      >
        <Text style={styles.rowLabel}>🔍  Test 404 Page</Text>
        <Text style={styles.chevron}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F0F8" },
  content: { padding: 20, gap: 12 },
  profile: {
    flexDirection: "row", alignItems: "center", gap: 16,
    backgroundColor: "#FFFFFF", borderRadius: 16, padding: 20,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  avatarCircle: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: "#FF4E8E", alignItems: "center", justifyContent: "center",
  },
  avatarText: { fontSize: 24, color: "#FFF", fontWeight: "900" },
  name: { fontSize: 18, fontWeight: "800", color: "#1F1235" },
  meta: { color: "#6B7280", fontSize: 13, marginTop: 2 },
  section: { fontSize: 12, fontWeight: "700", color: "#9CA3AF", letterSpacing: 1, marginTop: 8 },
  row: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    backgroundColor: "#FFFFFF", borderRadius: 14, padding: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  rowLabel: { color: "#1F1235", fontSize: 15, fontWeight: "600" },
  devRow: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    backgroundColor: "#FFFFFF", borderRadius: 14, padding: 16,
  },
  chevron: { color: "#9CA3AF", fontSize: 20 },
  signOutBtn: {
    backgroundColor: "#FEE2E2", borderRadius: 14, padding: 16,
    alignItems: "center", marginTop: 16,
    borderWidth: 1, borderColor: "#FECACA",
  },
  signOutText: { color: "#EF4444", fontWeight: "700", fontSize: 16 },
});
