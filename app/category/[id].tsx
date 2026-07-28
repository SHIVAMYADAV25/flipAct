// ============================================================
// app/category/[id].tsx  → Round Intro Screen (Act It Out style)
// ============================================================
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, Platform,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { getCategoryById } from "@/constants/gameData";
import { useAuth } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "act-it-out":
    "Always wanted to be an actor? Test your skills and act it out, or stay backstage and guess the word while your friends deliver the performances of their lives.",
  animals:
    "From domestic pets to wild beasts — can you act out these creatures without making a single sound? Your team has to guess them all!",
  brands:
    "You use them every day, but can you act them out without saying a word? From fast food to tech giants, show your brand loyalty!",
  music:
    "From classical instruments to modern genres — can you get your team vibing to the right beat without playing a single note?",
  remix:
    "A wild mix of everything! From impossible superpowers to crazy scenarios — anything goes in the Remix round. Good luck!",
  sports:
    "Get physical! Act out these sports and athletic activities without breaking any actual rules… or bones.",
};

export default function CategoryIntroScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { gameSession } = useAuth();
  const category = getCategoryById(id ?? "act-it-out");
  const currentTeam = gameSession?.teams[gameSession.currentTeamIndex];
  const roundNumber = gameSession?.currentRound ?? 1;
  const isFirstRound = gameSession?.isFirstRound ?? true;

  if (!category) {
    router.replace("/+not-found");
    return null;
  }

  const handlePlay = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isFirstRound) {
      // Only show tutorial for very first round
      router.push({
        pathname: "/game/tutorial",
        params: { categoryId: id, timer: String(gameSession?.timerDuration ?? 60) },
      });
    } else {
      // Skip tutorial for subsequent rounds — go straight to play
      router.push({
        pathname: "/game/play",
        params: { categoryId: id, timer: String(gameSession?.timerDuration ?? 60) },
      });
    }
  };

  const teamAvatar = currentTeam?.avatar ?? "🎮";
  const teamName = currentTeam?.name ?? "Team";

  return (
    <View style={[styles.container, { backgroundColor: category.bgColor }]}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.roundLabel}>Round {roundNumber}</Text>
        <View style={styles.videoBtn}>
          <Text style={{ fontSize: 18 }}>📹</Text>
        </View>
      </View>

      {/* Team badge */}
      {currentTeam && (
        <View style={styles.teamBadge}>
          <Text style={styles.teamBadgeAvatar}>{teamAvatar}</Text>
          <Text style={styles.teamBadgeName}>{teamName}</Text>
        </View>
      )}

      {/* Main content */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.illustrationCircle}>
          <Text style={styles.illustrationEmoji}>{category.emoji}</Text>
        </View>
        <Text style={styles.categoryTitle}>{category.name}</Text>
        <Text style={styles.categoryDesc}>
          {CATEGORY_DESCRIPTIONS[id ?? ""] ?? `Get ready to guess ${category.name} words!`}
        </Text>
      </ScrollView>

      {/* Play Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.playBtn} onPress={handlePlay} activeOpacity={0.85}>
          <Text style={styles.playBtnText}>Play</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingTop: 56, paddingBottom: 16,
  },
  closeBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.25)", alignItems: "center", justifyContent: "center",
  },
  closeText: { color: "#FFF", fontSize: 18, fontWeight: "700" },
  roundLabel: { fontSize: 20, fontWeight: "900", color: "#FFF" },
  videoBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.25)", alignItems: "center", justifyContent: "center",
  },
  teamBadge: {
    flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.25)", borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 8, marginBottom: 8,
  },
  teamBadgeAvatar: { fontSize: 20 },
  teamBadgeName: { color: "#FFF", fontSize: 15, fontWeight: "800" },
  content: {
    flexGrow: 1, alignItems: "center", justifyContent: "center",
    paddingHorizontal: 32, paddingVertical: 24, gap: 20,
  },
  illustrationCircle: {
    width: 150, height: 150, borderRadius: 75,
    backgroundColor: "rgba(255,255,255,0.22)", alignItems: "center", justifyContent: "center",
  },
  illustrationEmoji: { fontSize: 78 },
  categoryTitle: { fontSize: 38, fontWeight: "900", color: "#FFF", textAlign: "center" },
  categoryDesc: {
    fontSize: 17, color: "rgba(255,255,255,0.92)", textAlign: "center", lineHeight: 26, fontWeight: "600",
  },
  bottomBar: { padding: 24, paddingBottom: 44 },
  playBtn: {
    backgroundColor: "#FFFFFF", borderRadius: 20, height: 62,
    alignItems: "center", justifyContent: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2, shadowRadius: 10, elevation: 6,
  },
  playBtnText: { fontSize: 22, fontWeight: "900", color: "#FF4E8E" },
});
