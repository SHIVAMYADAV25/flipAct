// ============================================================
// app/(tabs)/categories.tsx  → Category/Round Selection
// ============================================================
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, Platform,
} from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { CATEGORIES } from "@/constants/gameData";
import * as Haptics from "expo-haptics";

export default function CategoriesScreen() {
  const { gameSession, setGameSession } = useAuth();
  const [selected, setSelected] = useState<string[]>(["act-it-out"]);

  const toggleCategory = (id: string) => {
    if (Platform.OS !== "web") Haptics.selectionAsync();
    setSelected((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((s) => s !== id) : prev) : [...prev, id]
    );
  };

  const handleStart = () => {
    if (!gameSession) return;
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setGameSession({ ...gameSession, selectedCategories: selected });
    // Navigate to first category intro
    router.push(`/category/${selected[0]}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backTxt}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Rounds{" "}
          <Text style={styles.roundCount}>({selected.length})</Text>
        </Text>
        <TouchableOpacity style={styles.shuffleBtn}>
          <Text style={styles.shuffleTxt}>⇄</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subLabel}>1 deck per round</Text>

      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {CATEGORIES.map((cat) => {
          const isSelected = selected.includes(cat.id);
          return (
            <TouchableOpacity
              key={cat.id}
              style={[styles.card, { backgroundColor: cat.bgColor }]}
              onPress={() => toggleCategory(cat.id)}
              activeOpacity={0.85}
            >
              {isSelected && (
                <View style={styles.checkBadge}>
                  <Text style={styles.checkTxt}>✓</Text>
                </View>
              )}
              {cat.id === "act-it-out" || cat.id === "brands" ? (
                <View style={styles.updatedBadge}>
                  <Text style={styles.updatedTxt}>Updated</Text>
                </View>
              ) : null}
              <Text style={styles.cardEmoji}>{cat.emoji}</Text>
              <Text style={[styles.cardName, { color: cat.color }]}>{cat.name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.startBtn} onPress={handleStart} activeOpacity={0.85}>
          <Text style={styles.startTxt}>Start</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F0F8" },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingTop: 60, paddingBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  backBtn: {
    width: 40, height: 40, alignItems: "center", justifyContent: "center",
  },
  backTxt: { fontSize: 24, color: "#FF4E8E", fontWeight: "700" },
  headerTitle: { fontSize: 20, fontWeight: "900", color: "#1A1A2E" },
  roundCount: { color: "#22C55E" },
  shuffleBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  shuffleTxt: { fontSize: 22, color: "#FF4E8E" },
  subLabel: {
    textAlign: "center", fontSize: 13, color: "#6B7280", fontWeight: "600",
    paddingVertical: 10, backgroundColor: "#FFFFFF",
    borderBottomWidth: 1, borderBottomColor: "#E5E7EB",
  },
  grid: {
    flexDirection: "row", flexWrap: "wrap",
    padding: 16, gap: 12,
  },
  card: {
    width: "47%", aspectRatio: 0.9,
    borderRadius: 20, alignItems: "center", justifyContent: "flex-end",
    paddingBottom: 18, paddingTop: 24,
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18, shadowRadius: 8, elevation: 6,
    position: "relative",
  },
  checkBadge: {
    position: "absolute", top: 10, right: 10,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: "#22C55E", alignItems: "center", justifyContent: "center",
    zIndex: 5,
  },
  checkTxt: { color: "#FFF", fontSize: 16, fontWeight: "900" },
  updatedBadge: {
    position: "absolute", top: 10, left: 10,
    backgroundColor: "#7B2FBE", borderRadius: 8,
    paddingHorizontal: 8, paddingVertical: 3, zIndex: 5,
  },
  updatedTxt: { color: "#FFF", fontSize: 10, fontWeight: "800" },
  cardEmoji: { fontSize: 56, marginBottom: 10 },
  cardName: { fontSize: 16, fontWeight: "900", textAlign: "center" },
  bottomBar: {
    padding: 20, paddingBottom: 36,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000", shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 8,
  },
  startBtn: {
    height: 58, borderRadius: 30,
    backgroundColor: "#FF4E8E", alignItems: "center", justifyContent: "center",
    shadowColor: "#FF4E8E", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  startTxt: { color: "#FFF", fontSize: 20, fontWeight: "900" },
});
