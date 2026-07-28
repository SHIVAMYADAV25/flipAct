// ============================================================
// context/AuthContext.tsx — Global Game State
// ============================================================
import React, { createContext, useContext, useState, useEffect } from "react";

export interface Team {
  id: string;
  name: string;
  avatar: string;
  color: string;
  score: number;
  roundScores: number[];
}

interface User {
  name: string;
  avatar: string;
}

interface GameSession {
  teams: Team[];
  currentTeamIndex: number;
  currentRound: number;
  selectedCategories: string[];
  timerDuration: number;
  isFirstRound: boolean; // only show tutorial on very first round
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  gameSession: GameSession | null;
  signIn: (name: string) => Promise<void>;
  signOut: () => void;
  setGameSession: (session: GameSession) => void;
  addScore: (teamId: string, score: number) => void;
  nextTeam: () => void;
  resetGame: () => void;
}

export const TEAM_PRESETS = [
  { name: "Wild Llamas",     avatar: "🦙", color: "#7B2FBE", bgColor: "#5B0DAF" },
  { name: "Patriotic Dogs",  avatar: "🐶", color: "#00B9A8", bgColor: "#008F80" },
  { name: "Sovereign Cats",  avatar: "🐱", color: "#3B82F6", bgColor: "#2563EB" },
  { name: "Howling Wolves",  avatar: "🐺", color: "#8B5CF6", bgColor: "#7C3AED" },
  { name: "Roaring Lions",   avatar: "🦁", color: "#3B82F6", bgColor: "#1D4ED8" },
  { name: "Mad Cows",        avatar: "🐮", color: "#10B981", bgColor: "#059669" },
  { name: "Raging Tigers",   avatar: "🐯", color: "#F59E0B", bgColor: "#D97706" },
  { name: "Stormy Starfish", avatar: "⭐", color: "#EC4899", bgColor: "#DB2777" },
];

export function generateTeams(count: number): Team[] {
  return Array.from({ length: count }, (_, i) => {
    const preset = TEAM_PRESETS[i % TEAM_PRESETS.length];
    return {
      id: `team_${i}`,
      name: preset.name,
      avatar: preset.avatar,
      color: preset.color,
      score: 0,
      roundScores: [],
    };
  });
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  gameSession: null,
  signIn: async () => {},
  signOut: () => {},
  setGameSession: () => {},
  addScore: () => {},
  nextTeam: () => {},
  resetGame: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>({ name: "Player", avatar: "P" });
  const [isLoading, setIsLoading] = useState(true);
  const [gameSession, setGameSessionState] = useState<GameSession | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const signIn = async (name: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setUser({ name, avatar: name.charAt(0).toUpperCase() });
  };

  const signOut = () => {
    setUser(null);
    setGameSessionState(null);
  };

  const setGameSession = (session: GameSession) => {
    setGameSessionState(session);
  };

  const addScore = (teamId: string, score: number) => {
    setGameSessionState((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        teams: prev.teams.map((t) =>
          t.id === teamId
            ? { ...t, score: t.score + score, roundScores: [...t.roundScores, score] }
            : t
        ),
      };
    });
  };

  const nextTeam = () => {
    setGameSessionState((prev) => {
      if (!prev) return prev;
      const nextIndex = prev.currentTeamIndex + 1;
      const nextRound =
        nextIndex >= prev.teams.length ? prev.currentRound + 1 : prev.currentRound;
      return {
        ...prev,
        currentTeamIndex: nextIndex >= prev.teams.length ? 0 : nextIndex,
        currentRound: nextRound,
        isFirstRound: false,
      };
    });
  };

  const resetGame = () => {
    setGameSessionState(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user, isLoading, gameSession,
        signIn, signOut, setGameSession,
        addScore, nextTeam, resetGame,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
