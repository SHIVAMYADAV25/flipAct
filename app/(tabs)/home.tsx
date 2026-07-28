// ============================================================
// app/(tabs)/home.tsx  → Team Mode Screen
// ============================================================
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, Platform,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { useAuth, generateTeams, TEAM_PRESETS } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

const TEAM_ANIMAL_EMOJIS = ["🦙","🐶","🐱","🐺","🦁","🐮","🐯","⭐"];

export default function HomeScreen() {
  const { setGameSession } = useAuth();
  const [teamCount, setTeamCount] = useState(2);

  const teams = generateTeams(teamCount);

  const haptic = () => {
    if (Platform.OS !== "web") Haptics.selectionAsync();
  };

  const decreaseTeams = () => {
    if (teamCount > 2) { setTeamCount((c) => c - 1); haptic(); }
  };
  const increaseTeams = () => {
    if (teamCount < 8) { setTeamCount((c) => c + 1); haptic(); }
  };

  const handleNext = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setGameSession({
      teams: generateTeams(teamCount),
      currentTeamIndex: 0,
      currentRound: 1,
      selectedCategories: [],
      timerDuration: 60,
      isFirstRound: true,
    });
    router.push("/categories");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.noAdsIcon}>
          <Text style={{ fontSize: 22 }}>🚫</Text>
        </View>
        <Text style={styles.pageTitle}>Team Mode</Text>
        <View style={{ width: 44 }} />
      </View>

      <Text style={styles.subtitle}>
        Select up to 8 teams{" "}
        <Text style={styles.countBadge}>({teamCount})</Text>
      </Text>

      {/* Team Grid */}
      <ScrollView
        contentContainerStyle={styles.teamGrid}
        showsVerticalScrollIndicator={false}
        style={styles.scrollArea}
      >
        {teams.map((team, i) => {
          const preset = TEAM_PRESETS[i % TEAM_PRESETS.length];
          return (
            <View key={team.id} style={styles.teamCard}>
              <View style={[styles.teamAvatarBg, { backgroundColor: preset.color }]}>
                <Text style={styles.teamAvatar}>{TEAM_ANIMAL_EMOJIS[i]}</Text>
              </View>
              <Text style={styles.teamName}>{team.name}</Text>
            </View>
          );
        })}
      </ScrollView>

      {/* Bottom Controls */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.countBtn, teamCount <= 2 && styles.countBtnDisabled]}
          onPress={decreaseTeams}
          activeOpacity={0.7}
        >
          <Text style={styles.countBtnText}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.countBtn, teamCount >= 8 && styles.countBtnDisabled]}
          onPress={increaseTeams}
          activeOpacity={0.7}
        >
          <Text style={styles.countBtnText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F0F8" },
  headerRow: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingTop: 60, paddingBottom: 8,
    backgroundColor: "#FFFFFF",
  },
  noAdsIcon: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: "#FEE2E2", alignItems: "center", justifyContent: "center",
  },
  pageTitle: { fontSize: 22, fontWeight: "900", color: "#1A1A2E" },
  subtitle: {
    fontSize: 15, fontWeight: "600", color: "#4B5563",
    textAlign: "center", paddingVertical: 14, backgroundColor: "#FFFFFF",
    borderBottomWidth: 1, borderBottomColor: "#E5E7EB",
  },
  countBadge: { color: "#22C55E", fontWeight: "900" },
  scrollArea: { flex: 1 },
  teamGrid: {
    flexDirection: "row", flexWrap: "wrap",
    padding: 16, gap: 16, justifyContent: "center",
  },
  teamCard: {
    width: "44%", alignItems: "center", gap: 10,
    paddingVertical: 20,
  },
  teamAvatarBg: {
    width: 110, height: 110, borderRadius: 55,
    alignItems: "center", justifyContent: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15, shadowRadius: 8, elevation: 6,
  },
  teamAvatar: { fontSize: 52 },
  teamName: { fontSize: 14, fontWeight: "800", color: "#1A1A2E", textAlign: "center" },
  bottomBar: {
    flexDirection: "row", gap: 10, padding: 20, paddingBottom: 36,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000", shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 8,
  },
  countBtn: {
    width: 54, height: 54, borderRadius: 16,
    backgroundColor: "#F3F4F6", alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderColor: "#E5E7EB",
  },
  countBtnDisabled: { opacity: 0.35 },
  countBtnText: { fontSize: 26, fontWeight: "900", color: "#374151" },
  nextBtn: {
    flex: 1, height: 54, borderRadius: 28,
    backgroundColor: "#FF4E8E", alignItems: "center", justifyContent: "center",
    shadowColor: "#FF4E8E", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  nextBtnText: { color: "#FFF", fontSize: 18, fontWeight: "900" },
});
