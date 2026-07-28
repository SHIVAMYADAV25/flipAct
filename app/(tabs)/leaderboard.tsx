// ============================================================
// app/(tabs)/leaderboard.tsx  → Final Leaderboard / End Screen
// ============================================================
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, Platform,
} from "react-native";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

export default function LeaderboardScreen() {
  const { gameSession, resetGame } = useAuth();

  const teams = gameSession
    ? [...gameSession.teams].sort((a, b) => b.score - a.score)
    : [];

  const winner = teams[0];
  const roundsLeft =
    gameSession
      ? Math.max(0, (gameSession.selectedCategories.length ?? 1) - gameSession.currentRound)
      : 0;

  const isGameOver = roundsLeft === 0;

  const handlePlayAgain = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    resetGame();
    router.replace("/home");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backTxt}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Leaderboard</Text>
        <View style={{ width: 44 }} />
      </View>

      {!isGameOver && (
        <Text style={styles.roundsLeft}>{roundsLeft} round{roundsLeft !== 1 ? "s" : ""} left</Text>
      )}
      {isGameOver && (
        <Text style={styles.gameOverBadge}>🏆 Game Over!</Text>
      )}

      {/* Winner spotlight */}
      {winner && (
        <View style={styles.winnerSection}>
          <View style={styles.starRow}>
            <Text style={styles.starDeco}>⭐</Text>
            <View style={styles.winnerCircle}>
              <Text style={styles.winnerEmoji}>{winner.avatar}</Text>
              <View style={styles.crownBadge}>
                <Text style={styles.crownTxt}>👑</Text>
              </View>
            </View>
            <Text style={styles.starDeco}>⭐</Text>
          </View>
          <View style={styles.starRow2}>
            <Text style={styles.starDecoSm}>⭐</Text>
            <Text style={styles.starDecoSm}>⭐</Text>
          </View>
          <Text style={styles.winnerName}>{winner.name}</Text>
          <Text style={styles.winnerScore}>{winner.score}</Text>
        </View>
      )}

      {/* Ranked list */}
      <ScrollView
        style={styles.rankList}
        contentContainerStyle={styles.rankContent}
        showsVerticalScrollIndicator={false}
      >
        {teams.slice(1).map((team, idx) => (
          <View key={team.id} style={styles.rankRow}>
            <Text style={styles.rankNum}>{idx + 2}</Text>
            <View style={[styles.rankAvatar, { backgroundColor: team.color }]}>
              <Text style={styles.rankAvatarTxt}>{team.avatar}</Text>
            </View>
            <Text style={styles.rankName}>{team.name}</Text>
            <Text style={styles.rankScore}>{team.score}</Text>
          </View>
        ))}
      </ScrollView>

      {isGameOver && (
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.playAgainBtn} onPress={handlePlayAgain} activeOpacity={0.85}>
            <Text style={styles.playAgainTxt}>Play Again 🎉</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2563EB" },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingTop: 56, paddingBottom: 8,
  },
  backBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  backTxt: { fontSize: 26, color: "#FFF", fontWeight: "700" },
  headerTitle: { fontSize: 22, fontWeight: "900", color: "#FFF" },
  roundsLeft: {
    textAlign: "center", color: "#FFD700", fontWeight: "800", fontSize: 14,
    marginBottom: 8,
  },
  gameOverBadge: {
    textAlign: "center", color: "#FFD700", fontWeight: "900", fontSize: 20,
    marginBottom: 4,
  },
  winnerSection: { alignItems: "center", paddingTop: 8, paddingBottom: 16 },
  starRow: { flexDirection: "row", alignItems: "center", gap: 16 },
  starRow2: { flexDirection: "row", gap: 80, marginTop: 2 },
  starDeco: { fontSize: 32, marginTop: -12 },
  starDecoSm: { fontSize: 20 },
  winnerCircle: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: "#FFD700", borderWidth: 4, borderColor: "#FFF",
    alignItems: "center", justifyContent: "center",
    shadowColor: "#FFD700", shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6, shadowRadius: 16, elevation: 12,
  },
  winnerEmoji: { fontSize: 58 },
  crownBadge: {
    position: "absolute", top: -16, right: -10,
  },
  crownTxt: { fontSize: 30 },
  winnerName: {
    color: "#FFF", fontSize: 22, fontWeight: "900", marginTop: 12,
  },
  winnerScore: {
    color: "#FFD700", fontSize: 52, fontWeight: "900", lineHeight: 58,
  },
  rankList: {
    flex: 1, backgroundColor: "#1A3FA3",
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    marginTop: 4,
  },
  rankContent: { padding: 16, gap: 10 },
  rankRow: {
    flexDirection: "row", alignItems: "center", gap: 14,
    backgroundColor: "#162E80", borderRadius: 16,
    paddingHorizontal: 18, paddingVertical: 14,
  },
  rankNum: { color: "#9CA3AF", fontWeight: "900", fontSize: 18, width: 28 },
  rankAvatar: {
    width: 48, height: 48, borderRadius: 24,
    alignItems: "center", justifyContent: "center",
  },
  rankAvatarTxt: { fontSize: 26 },
  rankName: { flex: 1, color: "#FFF", fontWeight: "700", fontSize: 16 },
  rankScore: { color: "#FFD700", fontWeight: "900", fontSize: 20 },
  bottomBar: {
    padding: 20, paddingBottom: 36,
    backgroundColor: "#1A3FA3",
  },
  playAgainBtn: {
    height: 58, borderRadius: 30,
    backgroundColor: "#FF4E8E", alignItems: "center", justifyContent: "center",
    shadowColor: "#FF4E8E", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  playAgainTxt: { color: "#FFF", fontSize: 20, fontWeight: "900" },
});
