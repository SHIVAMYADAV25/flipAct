// ============================================================
// app/(auth)/register.tsx  → STATIC ROUTE: "/register"
// ============================================================

import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function RegisterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👋 Welcome!</Text>
      <Text style={styles.subtitle}>Registration is not required — just enter your name on the login screen to start playing!</Text>
      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>← Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F0F8", alignItems: "center", justifyContent: "center", padding: 24 },
  title: { fontSize: 32, fontWeight: "900", color: "#1F1235", marginBottom: 16 },
  subtitle: { fontSize: 16, color: "#6B7280", textAlign: "center", marginBottom: 32, lineHeight: 24 },
  button: { backgroundColor: "#FF4E8E", borderRadius: 16, padding: 16, paddingHorizontal: 32 },
  buttonText: { color: "#FFF", fontWeight: "800", fontSize: 16 },
});
