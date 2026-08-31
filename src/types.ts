export type GameMode = 'KIDS' | 'LESSON' | 'RANDOM';

export interface SheetRow {
  mode: 'KIDS' | 'LESSON' | 'CATEGORIES' | string;
  category: string;
  word: string;
  hint1?: string;
  hint2?: string;
  hint3?: string;
  hint?: string;
  sentence?: string;
}

export interface LevelData {
  word: string;
  category: string;
  mode: string;
  hint1?: string;
  hint2?: string;
  hint3?: string;
}

export type GameStatus = 'SETUP' | 'PLAYING' | 'LEVEL_COMPLETED' | 'LEVEL_FAILED' | 'GAME_WON';

export type TeamMode = 'SOLO' | 'TEAMS' | 'CLASS_VS_TEACHER';

export interface TeamScore {
  name: string;
  score: number;
  color: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  levelsCleared: number;
  totalLevels: number;
  category: string;
  mode: string;
  timestamp: number;
  livesRemaining: number;
}
