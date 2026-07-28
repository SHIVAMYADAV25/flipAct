// ============================================================
// app/(auth)/login.tsx  → STATIC ROUTE: "/login"
// ============================================================
//
// 📚 ROUTE GROUP IN ACTION:
// File path: app/(auth)/login.tsx → URL: /login
// The "(auth)" folder is stripped from the URL automatically.
//
// This is a STATIC ROUTE — the URL /login never changes.
// ============================================================

import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  Alert, ActivityIndicator, ScrollView,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";

export default function LoginScreen() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const handleLogin = async () => {
    if (!name.trim()) {
      Alert.alert("Oops!", "Please enter your name to play!");
      return;
    }
    setLoading(true);
    try {
      await signIn(name.trim());
      // After signIn, (auth)/_layout.tsx detects user is logged in
      // and redirects to /home automatically!
    } catch {
      Alert.alert("Error", "Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Logo / Header */}
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🎭</Text>
          </View>
          <Text style={styles.title}>Guess Up!</Text>
          <Text style={styles.subtitle}>The hilarious heads-up party game</Text>
        </View>

        {/* How to play */}
        <View style={styles.howToPlay}>
          <Text style={styles.howTitle}>How to Play</Text>
          <View style={styles.step}>
            <Text style={styles.stepNum}>1</Text>
            <Text style={styles.stepText}>Hold the phone on your forehead</Text>
          </View>
          <View style={styles.step}>
            <Text style={styles.stepNum}>2</Text>
            <Text style={styles.stepText}>Your team acts out the word shown</Text>
          </View>
          <View style={styles.step}>
            <Text style={styles.stepNum}>3</Text>
            <Text style={styles.stepText}>Tilt down = Correct ✅  Tilt up = Pass ❌</Text>
          </View>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.label}>Your Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Raj, Priya..."
            placeholderTextColor="#9CA3AF"
            autoFocus
            maxLength={20}
            onSubmitEditing={handleLogin}
          />
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Let's Play! 🚀</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F0F8" },
  content: { flexGrow: 1, padding: 24, gap: 28, justifyContent: "center" },
  header: { alignItems: "center", gap: 12 },
  logoCircle: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: "#FF4E8E", alignItems: "center", justifyContent: "center",
    shadowColor: "#FF4E8E", shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4, shadowRadius: 16, elevation: 10,
  },
  logoEmoji: { fontSize: 52 },
  title: { fontSize: 38, fontWeight: "900", color: "#1F1235", letterSpacing: -1 },
  subtitle: { fontSize: 16, color: "#6B7280", textAlign: "center" },
  howToPlay: {
    backgroundColor: "#FFFFFF", borderRadius: 20, padding: 20, gap: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  howTitle: { fontSize: 16, fontWeight: "700", color: "#1F1235", marginBottom: 4 },
  step: { flexDirection: "row", alignItems: "center", gap: 12 },
  stepNum: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: "#FF4E8E", color: "#FFF",
    fontSize: 14, fontWeight: "800", textAlign: "center", lineHeight: 28,
  },
  stepText: { flex: 1, fontSize: 14, color: "#374151" },
  form: { gap: 12 },
  label: { fontSize: 14, color: "#374151", fontWeight: "600" },
  input: {
    backgroundColor: "#FFFFFF", borderRadius: 14, padding: 16,
    fontSize: 16, color: "#1F1235",
    borderWidth: 2, borderColor: "#E5E7EB",
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  button: {
    backgroundColor: "#FF4E8E", borderRadius: 16, padding: 18,
    alignItems: "center", marginTop: 4,
    shadowColor: "#FF4E8E", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 18 },
});
