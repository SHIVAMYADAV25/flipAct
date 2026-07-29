// ============================================================
// app/game/play.tsx  → Main Gameplay Screen
// ============================================================
// Phone held horizontally on forehead (landscape feel, portrait mode).
// Tilt phone UP (chin up / backward) → PASS (pink)
// Tilt phone DOWN (chin down / forward) → CORRECT (green)
// All text rotated 90° so it reads when phone is on forehead.
// ============================================================

import {
  View, Text, StyleSheet, Animated,
  TouchableOpacity, Dimensions, Platform, Modal,
} from "react-native";
import { useState, useEffect, useRef, useCallback } from "react";
import { useLocalSearchParams, router } from "expo-router";
import { Accelerometer } from "expo-sensors";
import * as Haptics from "expo-haptics";
import { getCategoryById, shuffleArray } from "@/constants/gameData";
import { useAuth } from "@/context/AuthContext";

const { height } = Dimensions.get("window");

type GameState = "countdown" | "head_check" | "playing" | "correct" | "pass" | "finished" | "timesup";

export default function GamePlayScreen() {
  const { categoryId, timer } = useLocalSearchParams<{ categoryId: string; timer: string }>();
  const { gameSession, addScore } = useAuth();
  const category = getCategoryById(categoryId ?? "act-it-out");
  const GAME_DURATION = parseInt(timer ?? "60", 10);
  const currentTeam = gameSession?.teams[gameSession.currentTeamIndex];

  const [gameState, setGameState] = useState<GameState>("countdown");
  const [countdown, setCountdown] = useState(3);
  const [words, setWords] = useState<string[]>([]);
  const [wordIndex, setWordIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<{ word: string; correct: boolean }[]>([]);
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  // "Keep phone straight" warning state
  const [showStraightWarn, setShowStraightWarn] = useState(false);

  const scoreRef = useRef(0);
  const resultsRef = useRef<{ word: string; correct: boolean }[]>([]);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const accelSub = useRef<ReturnType<typeof Accelerometer.addListener> | null>(null);
  const tiltLock = useRef(false);
  const gameStateRef = useRef<GameState>("countdown");
  const straightWarnTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { gameStateRef.current = gameState; }, [gameState]);

  // Initialize shuffled words
  useEffect(() => {
    if (category) setWords(shuffleArray(category.words));
  }, []);

  // Countdown 3→2→1→GO
  useEffect(() => {
    if (gameState !== "countdown") return;
    if (countdown === 0) {
      setGameState("head_check");
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown, gameState]);

  // Head check → auto start after 2.5s
  useEffect(() => {
    if (gameState !== "head_check") return;
    const t = setTimeout(() => setGameState("playing"), 2500);
    return () => clearTimeout(t);
  }, [gameState]);

  // Game timer
  useEffect(() => {
    if (gameState !== "playing") return;
    if (timeLeft === 0) {
      endGame();
      return;
    }
    const t = setTimeout(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, gameState]);

  // Accelerometer
  useEffect(() => {
    Accelerometer.setUpdateInterval(120);
    accelSub.current = Accelerometer.addListener(({ x, y, z }) => {
      const state = gameStateRef.current;

      // "Keep phone straight" check — very lenient (only warn if extremely tilted wrong)
      if (state === "playing") {
        // z being strongly positive means phone is face-up (not on forehead)
        // We use a very low threshold so we don't bother players much
        if (z > 0.75 && !tiltLock.current) {
          setShowStraightWarn(true);
          if (straightWarnTimer.current) clearTimeout(straightWarnTimer.current);
          straightWarnTimer.current = setTimeout(() => setShowStraightWarn(false), 2000);
        } else {
          setShowStraightWarn(false);
        }
      }

      if (state !== "playing") return;
      if (tiltLock.current) return;

      // Phone on forehead in portrait → y axis used
      // Tilt chin DOWN (forward) = CORRECT → y becomes more negative
      if (y < -0.55) {
        tiltLock.current = true;
        handleCorrect();
        setTimeout(() => { tiltLock.current = false; }, 1600);
      }
      // Tilt chin UP (backward) = PASS → y becomes more positive
      else if (y > 0.55) {
        tiltLock.current = true;
        handlePass();
        setTimeout(() => { tiltLock.current = false; }, 1600);
      }
    });
    return () => {
      accelSub.current?.remove();
      if (straightWarnTimer.current) clearTimeout(straightWarnTimer.current);
    };
  }, [words, wordIndex]);

  const pulseAnimation = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.05, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
    ]).start();
  };

  const handleCorrect = useCallback(() => {
    if (gameStateRef.current !== "playing") return;
    const word = words[wordIndex] ?? "";
    const newResults = [...resultsRef.current, { word, correct: true }];
    resultsRef.current = newResults;
    setResults(newResults);
    scoreRef.current += 1;
    setScore((s) => s + 1);
    setGameState("correct");
    pulseAnimation();
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setTimeout(() => {
      const nextIdx = wordIndex + 1;
      if (nextIdx >= words.length) { endGame(); return; }
      setWordIndex(nextIdx);
      setGameState("playing");
    }, 800);
  }, [words, wordIndex]);

  const handlePass = useCallback(() => {
    if (gameStateRef.current !== "playing") return;
    const word = words[wordIndex] ?? "";
    const newResults = [...resultsRef.current, { word, correct: false }];
    resultsRef.current = newResults;
    setResults(newResults);
    setGameState("pass");
    pulseAnimation();
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
    setTimeout(() => {
      const nextIdx = wordIndex + 1;
      if (nextIdx >= words.length) { endGame(); return; }
      setWordIndex(nextIdx);
      setGameState("playing");
    }, 800);
  }, [words, wordIndex]);

  const endGame = useCallback(() => {
    accelSub.current?.remove();
    setGameState("timesup");
    const finalScore = scoreRef.current;
    const finalResults = resultsRef.current;
    if (currentTeam) addScore(currentTeam.id, finalScore);

    setTimeout(() => {
      router.replace({
        pathname: "/game/result",
        params: {
          score: String(finalScore),
          categoryId: categoryId ?? "act-it-out",
          teamId: currentTeam?.id ?? "",
          teamName: currentTeam?.name ?? "",
          teamAvatar: currentTeam?.avatar ?? "🎮",
          total: String(finalResults.length),
          correct: JSON.stringify(finalResults.filter((r) => r.correct).map((r) => r.word)),
          skipped: JSON.stringify(finalResults.filter((r) => !r.correct).map((r) => r.word)),
        },
      });
    }, 1800);
  }, [categoryId, currentTeam]);

  // ─── COUNTDOWN ───
  if (gameState === "countdown") {
    return (
      <View style={styles.fullBlue}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => setShowLeaveModal(true)}>
          <Text style={styles.closeTxt}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.countdownNum}>{countdown > 0 ? countdown : "GO!"}</Text>
        <Text style={styles.getReadySide}>Get Ready!</Text>
      </View>
    );
  }

  // ─── HEAD CHECK ───
  if (gameState === "head_check") {
    return (
      <View style={styles.fullBlue}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => setShowLeaveModal(true)}>
          <Text style={styles.closeTxt}>✕</Text>
        </TouchableOpacity>
        <View style={styles.rotatedTextWrap}>
          <Text style={styles.headCheckText}>Place the phone on{"\n"}your forehead to{"\n"}start</Text>
        </View>
      </View>
    );
  }

  // ─── TIME'S UP ───
  if (gameState === "timesup") {
    return (
      <View style={styles.fullPink}>
        <View style={styles.rotatedTextWrap}>
          <Text style={styles.timesUpText}>Time's up</Text>
        </View>
        {/* Decorative circles */}
        <View style={[styles.dot, { bottom: "15%", left: "18%", opacity: 0.35 }]} />
        <View style={[styles.dot, { bottom: "12%", left: "42%", opacity: 0.3 }]} />
        <View style={[styles.dot, { bottom: "10%", right: "18%", opacity: 0.25 }]} />
      </View>
    );
  }

  // ─── PLAYING / CORRECT / PASS ───
  const isCorrect = gameState === "correct";
  const isPass = gameState === "pass";
  const isPlaying = gameState === "playing";
  const currentWord = words[wordIndex] ?? "";

  const bgColor = isCorrect ? "#22C55E" : isPass ? "#FF4E8E" : "#2563EB";
  const displayWord = isCorrect ? "Correct" : isPass ? "Pass" : currentWord;

  return (
    <>
      <Animated.View
        style={[styles.gameContainer, { backgroundColor: bgColor, transform: [{ scale: scaleAnim }] }]}
      >
        {/* Close button */}
        <TouchableOpacity style={styles.closeBtn} onPress={() => setShowLeaveModal(true)}>
          <Text style={styles.closeTxt}>✕</Text>
        </TouchableOpacity>

        {/* Timer on right (rotated) */}
        <Text style={styles.timerDisplay}>{timeLeft}</Text>

        {/* Score on left (rotated) */}
        <Text style={styles.scoreDisplay}>{score} correct</Text>

        {/* "Keep phone straight" warning */}
        {showStraightWarn && isPlaying && (
          <View style={styles.straightWarnWrap}>
            <Text style={styles.straightWarnText}>Keep phone on your head</Text>
          </View>
        )}

        {/* Decorative dots */}
        {/* <View style={[styles.dot, { bottom: "22%", left: "25%", opacity: 0.25 }]} />
        <View style={[styles.dot, { bottom: "18%", right: "22%", opacity: 0.2 }]} />
        <View style={[styles.dot, { bottom: "14%", left: "48%", opacity: 0.18 }]} /> */}

        {/* Main Word */}
        <View style={styles.wordContainer}>
          <Text style={styles.wordText} adjustsFontSizeToFit numberOfLines={3}>
            {displayWord}
          </Text>
        </View>

        {/* Manual tilt buttons (for testing / accessibility) */}
        {/* <View style={styles.manualBtns}>
          <TouchableOpacity
            style={[styles.manualBtn, { backgroundColor: "rgba(255,255,255,0.12)" }]}
            onPress={handlePass}
          >
            <Text style={styles.manualBtnTxt}>↑ Pass</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.manualBtn, { backgroundColor: "rgba(255,255,255,0.22)" }]}
            onPress={handleCorrect}
          >
            <Text style={styles.manualBtnTxt}>↓ Correct</Text>
          </TouchableOpacity>
        </View> */}
      </Animated.View>

      {/* Leave Game Modal */}
      <Modal visible={showLeaveModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {/* Rotated text */}
            <View style={styles.modalTextWrap}>
              <Text style={styles.modalTitle}>Leave Game</Text>
              <Text style={styles.modalSub}>Are you sure you want to leave{"\n"}this game?</Text>
              <Text style={styles.modalYes} onPress={() => { setShowLeaveModal(false); router.replace("/home"); }}>
                Yes, I'm sure
              </Text>
            </View>
            <TouchableOpacity
              style={styles.modalStayBtn}
              onPress={() => setShowLeaveModal(false)}
            >
              <Text style={styles.modalStayTxt}>No, let's play!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fullBlue: {
    flex: 1, backgroundColor: "#2563EB",
    alignItems: "center", justifyContent: "center",
  },
  fullPink: {
    flex: 1, backgroundColor: "#FF4E8E",
    alignItems: "center", justifyContent: "center",
  },
  closeBtn: {
    position: "absolute", top: 48, right: 20,
    width: 46, height: 46, borderRadius: 23,
    backgroundColor: "rgba(0,0,0,0.28)", alignItems: "center", justifyContent: "center",
    zIndex: 20,
  },
  closeTxt: { color: "#FFF", fontSize: 18, fontWeight: "900" },
  countdownNum: {
    color: "#FFF", fontSize: 130, fontWeight: "900",
    transform: [{ rotate: "90deg" }],
  },
  getReadySide: {
    position: "absolute", right: 22, top: "42%",
    color: "#FFD700", fontSize: 26, fontWeight: "900",
    transform: [{ rotate: "90deg" }],
  },
  rotatedTextWrap: {
    alignItems: "center", justifyContent: "center",
    width: height * 0.65,
    transform: [{ rotate: "90deg" }],
  },
  headCheckText: {
    color: "#FFF", fontSize: 32, fontWeight: "900",
    textAlign: "center", lineHeight: 44,
  },
  timesUpText: {
    color: "#FFF", fontSize: 80, fontWeight: "900",
    textAlign: "center", lineHeight: 88,
  },
  gameContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  timerDisplay: {
    position: "absolute", right: 22, top: "47%",
    fontSize: 56, fontWeight: "900", color: "#FFD700",
    transform: [{ rotate: "90deg" }],
  },
  scoreDisplay: {
    position: "absolute", left: 14, top: "49%",
    fontSize: 18, fontWeight: "800", color: "#00FFCC",
    transform: [{ rotate: "90deg" }], width: 130, textAlign: "center",
  },
  straightWarnWrap: {
    position: "absolute", bottom: "28%",
    backgroundColor: "rgba(0,0,0,0.45)", borderRadius: 14,
    paddingHorizontal: 20, paddingVertical: 10,
    transform: [{ rotate: "90deg" }],
  },
  straightWarnText: {
    color: "#FFF", fontSize: 15, fontWeight: "700", textAlign: "center",
  },
  dot: {
    position: "absolute", width: 36, height: 36, borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.5)",
  },
  wordContainer: { alignItems: "center", justifyContent: "center", paddingHorizontal: 40 },
  wordText: {
    color: "#FFFFFF", fontSize: 68, fontWeight: "900",
    textAlign: "center", lineHeight: 80,
    transform: [{ rotate: "90deg" }],
    width: height * 0.62,
  },
  manualBtns: {
    position: "absolute", bottom: 36,
    flexDirection: "row", gap: 12, paddingHorizontal: 20,
  },
  manualBtn: {
    flex: 1, paddingVertical: 12, borderRadius: 14,
    alignItems: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.25)",
  },
  manualBtnTxt: { color: "#FFF", fontWeight: "800", fontSize: 14 },
  // Modal
  modalOverlay: {
    flex: 1, backgroundColor: "rgba(0,0,0,0.55)",
    alignItems: "center", justifyContent: "center",
  },
  modalCard: {
    width: "82%", backgroundColor: "#FFFFFF",
    borderRadius: 28, padding: 24, gap: 20,
    flexDirection: "row", alignItems: "center",
    transform: [{ rotate: "90deg" }],
  },
  modalTextWrap: { flex: 1, gap: 6 },
  modalTitle: {
    fontSize: 20, fontWeight: "900", color: "#2563EB", marginBottom: 4,
  },
  modalSub: { fontSize: 15, fontWeight: "600", color: "#374151", lineHeight: 22 },
  modalYes: {
    fontSize: 14, fontWeight: "600", color: "#9CA3AF", marginTop: 12,
  },
  modalStayBtn: {
    backgroundColor: "#FF4E8E", borderRadius: 18,
    paddingVertical: 14, paddingHorizontal: 18,
    alignItems: "center", justifyContent: "center",
    shadowColor: "#FF4E8E", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 10, elevation: 6,
  },
  modalStayTxt: { color: "#FFF", fontSize: 15, fontWeight: "900", textAlign: "center" },
});
