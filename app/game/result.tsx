// ============================================================
// app/game/result.tsx  → Results Screen after each team's turn
// ============================================================
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, Platform,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

export default function ResultScreen() {
  const {
    score, categoryId, teamId, teamName, teamAvatar,
    total, correct, skipped,
  } = useLocalSearchParams<{
    score: string; categoryId: string; teamId: string;
    teamName: string; teamAvatar: string;
    total: string; correct: string; skipped: string;
  }>();

  const { gameSession, nextTeam, resetGame } = useAuth();

  const scoreNum = parseInt(score ?? "0", 10);
  const correctWords: string[] = JSON.parse(correct ?? "[]");
  const skippedWords: string[] = JSON.parse(skipped ?? "[]");

  // Build ordered list: correct words appear first, then skipped — interleaved for display variety
  const allWords = [
    ...correctWords.map((w) => ({ word: w, correct: true })),
    ...skippedWords.map((w) => ({ word: w, correct: false })),
  ];

  const isLastTeam = gameSession && gameSession.currentTeamIndex === gameSession.teams.length - 1;
  const totalRounds = gameSession?.selectedCategories.length ?? 1;
  const currentRound = gameSession?.currentRound ?? 1;
  const isGameOver = isLastTeam && currentRound >= totalRounds;

  // Sorted leaderboard
  const sortedTeams = gameSession
    ? [...gameSession.teams].sort((a, b) => b.score - a.score)
    : [];

  const handleNextTeam = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    nextTeam();
    // Check if game is over BEFORE calling nextTeam
    if (isGameOver) {
      router.replace("/leaderboard");
    } else if (isLastTeam) {
      // Next round — go to next category
      const nextRoundIndex = currentRound; // after nextTeam currentRound+1 but we calc index here
      const cats = gameSession?.selectedCategories ?? [];
      const nextCat = cats[currentRound] ?? cats[0];
      router.replace(`/category/${nextCat}`);
    } else {
      // Same round, next team
      const cats = gameSession?.selectedCategories ?? [];
      const catIndex = currentRound - 1;
      const nextCat = cats[catIndex] ?? cats[0];
      router.replace(`/category/${nextCat}`);
    }
  };

  const handleEndGame = () => {
    router.replace("/leaderboard");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={handleEndGame}>
          <Text style={styles.closeTxt}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Results</Text>
        <TouchableOpacity style={styles.reportBtn}>
          <Text style={styles.reportTxt}>⚠</Text>
        </TouchableOpacity>
      </View>

      {/* Team + Round badge */}
      <View style={styles.teamBadge}>
        <Text style={styles.teamBadgeAvatar}>{teamAvatar}</Text>
        <Text style={styles.teamBadgeName}>
          {teamName} -{" "}
          <Text style={styles.teamBadgeRound}>Round {currentRound}</Text>
        </Text>
      </View>

      {/* Score circle */}
      <View style={styles.scoreArea}>
        <Text style={styles.starSide}>⭐</Text>
        <View style={styles.scoreCircleOuter}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreNum}>{scoreNum}</Text>
          </View>
        </View>
        <Text style={styles.starSide}>⭐</Text>
      </View>
      <View style={styles.starsRow}>
        <Text style={styles.starSmall}>⭐</Text>
        <Text style={styles.starSmall}>⭐</Text>
      </View>

      {/* Words list */}
      <ScrollView
        style={styles.wordsList}
        contentContainerStyle={styles.wordsContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.wordsHeader}>Words guessed</Text>
        {allWords.map((item, i) => (
          <Text
            key={i}
            style={[styles.wordItem, item.correct ? styles.wordCorrect : styles.wordSkipped]}
          >
            {item.word}
          </Text>
        ))}
      </ScrollView>

      {/* Mini leaderboard */}
      {sortedTeams.length > 0 && (
        <View style={styles.miniLead}>
          {sortedTeams.slice(0, 3).map((t, idx) => (
            <View key={t.id} style={styles.miniLeadRow}>
              <Text style={styles.miniLeadRank}>#{idx + 1}</Text>
              <Text style={styles.miniLeadAvatar}>{t.avatar}</Text>
              <Text style={styles.miniLeadName} numberOfLines={1}>{t.name}</Text>
              <Text style={styles.miniLeadScore}>{t.score}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Bottom */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.leaderBtn} onPress={handleEndGame}>
          <Text style={styles.leaderIcon}>📊</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.nextTeamBtn} onPress={handleNextTeam} activeOpacity={0.85}>
          <Text style={styles.nextTeamTxt}>
            {isGameOver ? "See Leaderboard" : isLastTeam ? "Next Round" : "Next Team"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2563EB" },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingTop: 56, paddingBottom: 12,
  },
  closeBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.3)", alignItems: "center", justifyContent: "center",
  },
  closeTxt: { color: "#FFF", fontSize: 18, fontWeight: "900" },
  headerTitle: { fontSize: 22, fontWeight: "900", color: "#FFF" },
  reportBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.3)", alignItems: "center", justifyContent: "center",
  },
  reportTxt: { color: "#FFF", fontSize: 18 },
  teamBadge: {
    flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.3)", borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 8, marginBottom: 8,
  },
  teamBadgeAvatar: { fontSize: 20 },
  teamBadgeName: { color: "#FFF", fontSize: 15, fontWeight: "700" },
  teamBadgeRound: { color: "#FFD700", fontWeight: "900" },
  scoreArea: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 16, marginTop: 4,
  },
  starSide: { fontSize: 38, marginTop: -18 },
  scoreCircleOuter: {
    width: 108, height: 108, borderRadius: 54,
    borderWidth: 4, borderColor: "#FFD700",
    backgroundColor: "#7B2FBE",
    alignItems: "center", justifyContent: "center",
    shadowColor: "#7B2FBE", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5, shadowRadius: 12, elevation: 10,
  },
  scoreCircle: { alignItems: "center", justifyContent: "center" },
  scoreNum: { color: "#FFF", fontSize: 52, fontWeight: "900" },
  starsRow: {
    flexDirection: "row", justifyContent: "center", gap: 90, marginTop: 2, marginBottom: 6,
  },
  starSmall: { fontSize: 22 },
  wordsList: {
    flex: 1, backgroundColor: "#1A3FA3",
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
  },
  wordsContent: { padding: 24, paddingBottom: 16 },
  wordsHeader: {
    color: "#FFD700", fontSize: 13, fontWeight: "800",
    textAlign: "center", marginBottom: 14, letterSpacing: 0.8, textTransform: "uppercase",
  },
  wordItem: { fontSize: 20, textAlign: "center", paddingVertical: 5 },
  wordCorrect: { color: "#FFFFFF", fontWeight: "800" },
  wordSkipped: { color: "rgba(255,255,255,0.35)", fontWeight: "500" },
  miniLead: {
    backgroundColor: "#162E80", paddingHorizontal: 20, paddingVertical: 10,
  },
  miniLeadRow: {
    flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 4,
  },
  miniLeadRank: { color: "#FFD700", fontWeight: "900", fontSize: 14, width: 28 },
  miniLeadAvatar: { fontSize: 18 },
  miniLeadName: { flex: 1, color: "#FFF", fontWeight: "700", fontSize: 14 },
  miniLeadScore: { color: "#FFD700", fontWeight: "900", fontSize: 16 },
  bottomBar: {
    flexDirection: "row", gap: 12, padding: 20, paddingBottom: 36,
    backgroundColor: "#1A3FA3",
  },
  leaderBtn: {
    width: 54, height: 54, borderRadius: 14,
    backgroundColor: "#2563EB", alignItems: "center", justifyContent: "center",
  },
  leaderIcon: { fontSize: 24 },
  nextTeamBtn: {
    flex: 1, height: 54, borderRadius: 28,
    backgroundColor: "#FF4E8E", alignItems: "center", justifyContent: "center",
    shadowColor: "#FF4E8E", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  nextTeamTxt: { color: "#FFF", fontSize: 18, fontWeight: "900" },
});
