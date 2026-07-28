// ============================================================
// app/game/tutorial.tsx  → Tutorial Screen (first round only)
// ============================================================
import {
  View, Text, TouchableOpacity, StyleSheet, Dimensions, Animated,
} from "react-native";
import { useState, useRef, useEffect } from "react";
import { useLocalSearchParams, router } from "expo-router";

const { height } = Dimensions.get("window");

type TutorialStep = {
  id: string;
  bg: string;
  instruction: string;
  showPhone?: "correct" | "pass";
  arrowDir?: "up" | "down";
};

const STEPS: TutorialStep[] = [
  {
    id: "forehead",
    bg: "#2563EB",
    instruction: "Place the phone on your forehead to start",
  },
  {
    id: "correct",
    bg: "#2563EB",
    instruction: "Tilt the phone down if you guessed the word",
    showPhone: "correct",
    arrowDir: "down",
  },
  {
    id: "pass",
    bg: "#2563EB",
    instruction: "Tilt the phone up if you want to pass the word",
    showPhone: "pass",
    arrowDir: "up",
  },
];

export default function TutorialScreen() {
  const { categoryId, timer } = useLocalSearchParams<{ categoryId: string; timer: string }>();
  const [step, setStep] = useState(0);
  const phoneSwing = useRef(new Animated.Value(0)).current;

  const current = STEPS[step];

  // Swing animation for phone
  useEffect(() => {
    if (!current.showPhone) return;
    const dir = current.arrowDir === "down" ? 1 : -1;
    Animated.loop(
      Animated.sequence([
        Animated.timing(phoneSwing, { toValue: dir * 18, duration: 700, useNativeDriver: true }),
        Animated.timing(phoneSwing, { toValue: 0, duration: 700, useNativeDriver: true }),
        Animated.delay(400),
      ])
    ).start();
    return () => phoneSwing.setValue(0);
  }, [step]);

  const handleTap = () => {
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      router.replace({
        pathname: "/game/play",
        params: { categoryId, timer },
      });
    }
  };

  const isCorrect = current.showPhone === "correct";
  const isPass = current.showPhone === "pass";

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: current.bg }]}
      onPress={handleTap}
      activeOpacity={1}
    >
      {/* Tutorial badge — rotated on right */}
      <Text style={styles.tutorialBadge}>Tutorial</Text>

      {/* Phone illustration with swing */}
      {current.showPhone && (
        <View style={styles.phoneWrap}>
          {/* Arrow UP (pass) */}
          {isPass && (
            <Animated.Text style={[styles.arrowEmoji, { transform: [{ translateX: phoneSwing }] }]}>
              ↗
            </Animated.Text>
          )}

          {/* Phone mock */}
          <Animated.View
            style={[
              styles.phoneMock,
              { backgroundColor: isCorrect ? "#22C55E" : "#FF4E8E" },
              { transform: [{ rotate: "-12deg" }, { translateY: phoneSwing }] },
            ]}
          >
            <View style={styles.phoneMockInner}>
              <Text style={styles.phoneMockText}>
                {isCorrect ? "Correct" : "Pass"}
              </Text>
            </View>
          </Animated.View>

          {/* Arrow DOWN (correct) */}
          {isCorrect && (
            <Animated.Text style={[styles.arrowEmoji, { transform: [{ translateX: Animated.multiply(phoneSwing, -1) }] }]}>
              ↙
            </Animated.Text>
          )}
          {isPass && (
            <Animated.Text style={[styles.arrowEmoji, styles.arrowBottom, { transform: [{ translateX: phoneSwing }] }]}>
              ↙
            </Animated.Text>
          )}
        </View>
      )}

      {/* Instruction text — rotated 90° */}
      <View style={styles.instructionWrap}>
        <Text style={styles.instruction}>{current.instruction}</Text>
      </View>

      {/* Continue button */}
      <View style={styles.continueBtn}>
        <Text style={styles.continueTxt}>Continue</Text>
      </View>

      {/* Tap hint */}
      <Text style={styles.tapHint}>Tap anywhere to continue</Text>

      {/* Decorative dots */}
      <View style={[styles.dot, { bottom: "22%", left: "12%", opacity: 0.3 }]} />
      <View style={[styles.dot, { bottom: "18%", left: "38%", opacity: 0.25 }]} />
      <View style={[styles.dot, { bottom: "14%", right: "20%", opacity: 0.2 }]} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, alignItems: "center", justifyContent: "center",
  },
  tutorialBadge: {
    position: "absolute", right: 20, top: "46%",
    fontSize: 24, fontWeight: "900", color: "#FFD700",
    transform: [{ rotate: "90deg" }],
  },
  phoneWrap: {
    alignItems: "center", justifyContent: "center",
    gap: 20, marginBottom: 20, flex: 1,
  },
  arrowEmoji: {
    fontSize: 64, color: "#FFFFFF", fontWeight: "900",
  },
  arrowBottom: { marginTop: -20 },
  phoneMock: {
    width: 155, height: 255, borderRadius: 22,
    alignItems: "center", justifyContent: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35, shadowRadius: 20, elevation: 14,
    // dark navy border
    borderWidth: 6, borderColor: "#1E2A5A",
  },
  phoneMockInner: {
    width: "100%", height: "100%",
    borderRadius: 16, alignItems: "center", justifyContent: "center",
  },
  phoneMockText: {
    color: "#FFF", fontSize: 26, fontWeight: "900",
    transform: [{ rotate: "90deg" }],
  },
  instructionWrap: {
    position: "absolute", left: 44, top: 0, bottom: 0,
    justifyContent: "center",
    width: height * 0.55,
    transform: [{ rotate: "90deg" }],
  },
  instruction: {
    fontSize: 26, fontWeight: "900", color: "#FFF",
    textAlign: "center", lineHeight: 36,
  },
  continueBtn: {
    position: "absolute", left: 24, top: "45%",
    backgroundColor: "#FFFFFF", borderRadius: 22,
    paddingHorizontal: 22, paddingVertical: 14,
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15, shadowRadius: 8, elevation: 6,
    transform: [{ translateY: -28 }],
  },
  continueTxt: { color: "#FF4E8E", fontSize: 15, fontWeight: "900" },
  tapHint: {
    position: "absolute", bottom: 36,
    color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: "600",
  },
  dot: {
    position: "absolute", width: 32, height: 32, borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.5)",
  },
});
