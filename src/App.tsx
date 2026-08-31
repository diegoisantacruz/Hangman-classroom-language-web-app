import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  GameMode, 
  GameStatus, 
  LevelData, 
  SheetRow, 
  TeamMode, 
  TeamScore, 
  LeaderboardEntry 
} from './types';
import { 
  DEFAULT_SHEET_URL, 
  fetchSheetData, 
  BUILTIN_VOCABITO_DATA 
} from './data/defaultData';
import { soundManager } from './utils/audio';
import { getAlwaysValidHint } from './utils/linguistics';
import { GameHeader } from './components/GameHeader';
import { GameSetup } from './components/GameSetup';
import { HangmanCanvas } from './components/HangmanCanvas';
import { WordSlots } from './components/WordSlots';
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { 
  SheetConfigModal, 
  LevelResultModal, 
  GrandVictoryModal, 
  LeaderboardModal 
} from './components/Modals';
import { 
  Lightbulb, 
  BookOpen, 
  Sparkles, 
  FileText, 
  HelpCircle, 
  Flame, 
  CheckCircle2,
  Volume2
} from 'lucide-react';

const TOTAL_LEVELS_PER_MATCH = 8;
const MAX_LIVES = 6;
const LEADERBOARD_STORAGE_KEY = 'HANGMAN_CLASSROOM_LEADERBOARD';
const SHEET_URL_STORAGE_KEY = 'HANGMAN_CLASSROOM_SHEET_URL';

export function App() {
  // Data & Google Sheets
  const [sheetUrl, setSheetUrl] = useState<string>(() => {
    return localStorage.getItem(SHEET_URL_STORAGE_KEY) || DEFAULT_SHEET_URL;
  });
  const [sheetData, setSheetData] = useState<SheetRow[]>(BUILTIN_VOCABITO_DATA);
  const [isLiveSheet, setIsLiveSheet] = useState<boolean>(false);
  const [isLoadingSheet, setIsLoadingSheet] = useState<boolean>(false);
  const [sheetError, setSheetError] = useState<string | undefined>();

  // Game Progress State
  const [gameStatus, setGameStatus] = useState<GameStatus>('SETUP');
  const [gameMode, setGameMode] = useState<GameMode>('LESSON');
  const [activeCategory, setActiveCategory] = useState<string>('Escobedo 01: José Alfredo Jiménez');
  const [levelQueue, setLevelQueue] = useState<LevelData[]>([]);
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(0);
  const [levelsCleared, setLevelsCleared] = useState<number>(0);

  // Active Level State
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [wrongGuessesCount, setWrongGuessesCount] = useState<number>(0);
  const [revealedHints, setRevealedHints] = useState<Set<number>>(new Set());
  const [score, setScore] = useState<number>(0);
  const [scoreDelta, setScoreDelta] = useState<{ value: number; id: number } | null>(null);

  // Teams State
  const [teamMode, setTeamMode] = useState<TeamMode>('SOLO');
  const [teams, setTeams] = useState<TeamScore[]>([
    { name: 'Team Green', score: 0, color: '#1B4332' },
    { name: 'Team Gold', score: 0, color: '#C28B56' },
  ]);
  const [activeTeamIndex, setActiveTeamIndex] = useState<number>(0);

  // Classroom / Zoom / Accessibility Preferences
  const [isZoomMode, setIsZoomMode] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Modals
  const [isSheetModalOpen, setIsSheetModalOpen] = useState<boolean>(false);
  const [isResultModalOpen, setIsResultModalOpen] = useState<boolean>(false);
  const [isGrandVictoryModalOpen, setIsGrandVictoryModalOpen] = useState<boolean>(false);
  const [isLeaderboardModalOpen, setIsLeaderboardModalOpen] = useState<boolean>(false);
  const [lastLevelWon, setLastLevelWon] = useState<boolean>(false);
  const [lastScoreAdded, setLastScoreAdded] = useState<number>(0);

  // Leaderboard
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load Sheet Data
  const loadData = useCallback(async (url: string) => {
    setIsLoadingSheet(true);
    setSheetError(undefined);
    const result = await fetchSheetData(url);
    setSheetData(result.data);
    setIsLiveSheet(result.isLive);
    if (result.error) {
      setSheetError(result.error);
    }
    setIsLoadingSheet(false);
  }, []);

  useEffect(() => {
    loadData(sheetUrl);
  }, [loadData, sheetUrl]);

  // Current Level Data
  const currentLevel: LevelData | undefined = levelQueue[currentLevelIndex];

  // Calculate target letters
  const targetLetters = useMemo(() => {
    if (!currentLevel) return new Set<string>();
    const letters = new Set<string>();
    for (const char of currentLevel.word.toUpperCase()) {
      if (/[A-Z0-9ÁÉÍÓÚÑÜ]/.test(char)) {
        letters.add(char);
      }
    }
    return letters;
  }, [currentLevel]);

  // Check if word is fully solved
  const isWordSolved = useMemo(() => {
    if (!currentLevel || targetLetters.size === 0) return false;
    for (const char of targetLetters) {
      let match = guessedLetters.has(char);
      if (!match) {
        if (char === 'Á' && guessedLetters.has('A')) match = true;
        if (char === 'É' && guessedLetters.has('E')) match = true;
        if (char === 'Í' && guessedLetters.has('I')) match = true;
        if (char === 'Ó' && guessedLetters.has('O')) match = true;
        if (char === 'Ú' && guessedLetters.has('U')) match = true;
        if (char === 'Ü' && guessedLetters.has('U')) match = true;
        if (char === 'Ñ' && guessedLetters.has('N')) match = true;
      }
      if (!match) return false;
    }
    return true;
  }, [currentLevel, targetLetters, guessedLetters]);

  // Start 8-Level Match
  const handleStartGame = (mode: GameMode, category: string, selectedTeamMode: TeamMode) => {
    setGameMode(mode);
    setActiveCategory(category);
    setTeamMode(selectedTeamMode);

    if (selectedTeamMode === 'TEAMS') {
      setTeams([
        { name: 'Team Green', score: 0, color: '#1B4332' },
        { name: 'Team Gold', score: 0, color: '#C28B56' },
      ]);
    } else if (selectedTeamMode === 'CLASS_VS_TEACHER') {
      setTeams([
        { name: 'Class Students', score: 0, color: '#1B4332' },
        { name: 'Teacher', score: 0, color: '#C62828' },
      ]);
    }

    setActiveTeamIndex(0);

    // Filter matching rows
    let pool: SheetRow[] = [];
    if (mode === 'RANDOM') {
      pool = [...sheetData];
    } else if (mode === 'KIDS') {
      pool = sheetData.filter(
        (r) =>
          (r.mode.toUpperCase() === 'KIDS' || r.mode.toUpperCase() === 'CATEGORIES') &&
          r.category === category
      );
    } else {
      pool = sheetData.filter(
        (r) => r.mode.toUpperCase() === 'LESSON' && r.category === category
      );
    }

    if (pool.length === 0) {
      pool = [...sheetData];
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => 0.5 - Math.random());

    // Build 8-level queue
    const queue: LevelData[] = [];
    for (let i = 0; i < TOTAL_LEVELS_PER_MATCH; i++) {
      const item = shuffled[i % shuffled.length];
      queue.push({
        word: item.word,
        category: item.category,
        mode: item.mode,
        hint1: item.hint1,
        hint2: item.hint2,
        hint3: item.hint3,
      });
    }

    setLevelQueue(queue);
    setCurrentLevelIndex(0);
    setLevelsCleared(0);
    setScore(0);
    setGuessedLetters(new Set());
    setWrongGuessesCount(0);
    setRevealedHints(new Set());
    setGameStatus('PLAYING');

    soundManager.stopTensionMusic();
    soundManager.playClick();
  };

  // Trigger Score Animation
  const addScore = useCallback((points: number) => {
    setScore((prev) => prev + points);
    setScoreDelta({ value: points, id: Date.now() });

    if (teamMode !== 'SOLO') {
      setTeams((prevTeams) => {
        const updated = [...prevTeams];
        if (updated[activeTeamIndex]) {
          updated[activeTeamIndex].score += points;
        }
        return updated;
      });
    }

    setTimeout(() => {
      setScoreDelta(null);
    }, 1500);
  }, [teamMode, activeTeamIndex]);

  // Handle Letter Selection
  const handleLetterClick = useCallback(
    (letter: string) => {
      if (gameStatus !== 'PLAYING' || !currentLevel) return;
      const upper = letter.toUpperCase();
      if (guessedLetters.has(upper)) return;

      soundManager.playClick();

      const newGuessed = new Set(guessedLetters);
      newGuessed.add(upper);
      setGuessedLetters(newGuessed);

      const normWord = currentLevel.word.toUpperCase();
      const directMatch = normWord.includes(upper);
      let accentMatch = false;

      if (upper === 'A' && normWord.includes('Á')) accentMatch = true;
      if (upper === 'E' && normWord.includes('É')) accentMatch = true;
      if (upper === 'I' && normWord.includes('Í')) accentMatch = true;
      if (upper === 'O' && normWord.includes('Ó')) accentMatch = true;
      if (upper === 'U' && (normWord.includes('Ú') || normWord.includes('Ü'))) accentMatch = true;
      if (upper === 'N' && normWord.includes('Ñ')) accentMatch = true;

      const isHit = directMatch || accentMatch;

      if (isHit) {
        soundManager.playCorrect();
        addScore(15);
      } else {
        soundManager.playWrong();
        const newWrong = wrongGuessesCount + 1;
        setWrongGuessesCount(newWrong);

        const livesLeft = Math.max(0, MAX_LIVES - newWrong);

        if (livesLeft === 2 || livesLeft === 1) {
          soundManager.startTensionMusic();
        } else if (livesLeft === 0) {
          soundManager.stopTensionMusic();
        }

        if (teamMode !== 'SOLO') {
          setActiveTeamIndex((prev) => (prev + 1) % teams.length);
        }
      }
    },
    [
      gameStatus,
      currentLevel,
      guessedLetters,
      wrongGuessesCount,
      addScore,
      teamMode,
      teams.length,
    ]
  );

  // Monitor Word Solved or Level Failed
  useEffect(() => {
    if (gameStatus !== 'PLAYING' || !currentLevel) return;

    if (isWordSolved) {
      soundManager.stopTensionMusic();
      soundManager.playLevelWin();

      const remainingLives = Math.max(0, MAX_LIVES - wrongGuessesCount);
      const completionBonus = 50 + remainingLives * 15;
      addScore(completionBonus);
      setLevelsCleared((prev) => prev + 1);

      setLastLevelWon(true);
      setLastScoreAdded(completionBonus);
      setGameStatus('LEVEL_COMPLETED');
      setIsResultModalOpen(true);
    } else if (wrongGuessesCount >= MAX_LIVES) {
      soundManager.stopTensionMusic();
      soundManager.playGameOver();

      setLastLevelWon(false);
      setLastScoreAdded(0);
      setGameStatus('LEVEL_FAILED');
      setIsResultModalOpen(true);
    }
  }, [isWordSolved, wrongGuessesCount, gameStatus, currentLevel, addScore]);

  // Proceed to Next Level
  const handleNextLevel = () => {
    setIsResultModalOpen(false);

    if (currentLevelIndex < TOTAL_LEVELS_PER_MATCH - 1) {
      const nextIdx = currentLevelIndex + 1;
      setCurrentLevelIndex(nextIdx);
      setGuessedLetters(new Set());
      setWrongGuessesCount(0);
      setRevealedHints(new Set());
      setGameStatus('PLAYING');
      soundManager.stopTensionMusic();
    } else {
      setGameStatus('GAME_WON');
      soundManager.stopTensionMusic();
      soundManager.playGrandVictory();
      setIsGrandVictoryModalOpen(true);
    }
  };

  // Toggle Specific Hint (1, 2, or 3) - ALWAYS CLICKABLE!
  const handleToggleHint = (hintNumber: number) => {
    soundManager.playClick();
    setRevealedHints((prev) => {
      const next = new Set(prev);
      if (next.has(hintNumber)) {
        next.delete(hintNumber);
      } else {
        next.add(hintNumber);
      }
      return next;
    });
  };

  // Physical Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameStatus !== 'PLAYING') return;
      if (isSheetModalOpen || isResultModalOpen || isGrandVictoryModalOpen || isLeaderboardModalOpen)
        return;

      const key = e.key.toUpperCase();
      if (/^[A-Z]$/.test(key)) {
        e.preventDefault();
        handleLetterClick(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    gameStatus,
    handleLetterClick,
    isSheetModalOpen,
    isResultModalOpen,
    isGrandVictoryModalOpen,
    isLeaderboardModalOpen,
  ]);

  // Save Sheet URL
  const handleSaveSheetUrl = (newUrl: string) => {
    setSheetUrl(newUrl);
    localStorage.setItem(SHEET_URL_STORAGE_KEY, newUrl);
    setIsSheetModalOpen(false);
    loadData(newUrl);
  };

  // Save to Leaderboard
  const handleSaveToLeaderboard = (studentName: string) => {
    const newEntry: LeaderboardEntry = {
      id: `${Date.now()}-${Math.random()}`,
      name: studentName,
      score,
      levelsCleared,
      totalLevels: TOTAL_LEVELS_PER_MATCH,
      category: activeCategory,
      mode: gameMode,
      timestamp: Date.now(),
      livesRemaining: Math.max(0, MAX_LIVES - wrongGuessesCount),
    };

    const updated = [newEntry, ...leaderboard];
    setLeaderboard(updated);
    try {
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // LocalStorage fallback
    }
  };

  const handleClearLeaderboard = () => {
    if (window.confirm('Reset all scores on the Classroom Leaderboard?')) {
      setLeaderboard([]);
      localStorage.removeItem(LEADERBOARD_STORAGE_KEY);
    }
  };

  // Sound Mute Toggle
  const handleToggleMute = () => {
    soundManager.isMuted = !isMuted;
    setIsMuted(!isMuted);
    if (!isMuted) {
      soundManager.stopTensionMusic();
    }
  };

  // Pronounce Current Word
  const handleSpeakWord = () => {
    if (currentLevel) {
      soundManager.speakWord(currentLevel.word);
    }
  };

  const handleReturnToMenu = () => {
    soundManager.stopTensionMusic();
    setIsGrandVictoryModalOpen(false);
    setIsResultModalOpen(false);
    setGameStatus('SETUP');
  };

  const handleRestartGame = () => {
    soundManager.stopTensionMusic();
    setIsGrandVictoryModalOpen(false);
    setIsResultModalOpen(false);
    handleStartGame(gameMode, activeCategory, teamMode);
  };

  return (
    <div
      id="app-root-container"
      className="w-screen h-screen overflow-hidden bg-[#FAF7F2] text-[#1F2937] flex flex-col font-sans selection:bg-[#1B4332] selection:text-white"
    >
      {/* Main Container */}
      <div className="w-full h-full flex flex-col overflow-hidden">
        {gameStatus === 'SETUP' ? (
          <main className="w-full flex-1 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <GameSetup
              sheetData={sheetData}
              isLiveSheet={isLiveSheet}
              isLoading={isLoadingSheet}
              sheetError={sheetError}
              onStartGame={handleStartGame}
              onOpenSheetConfig={() => setIsSheetModalOpen(true)}
              onOpenLeaderboard={() => setIsLeaderboardModalOpen(true)}
              isZoomMode={isZoomMode}
              onToggleZoom={() => setIsZoomMode(!isZoomMode)}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
            />
          </main>
        ) : (
          <main className="w-full h-full flex flex-col overflow-hidden">
            {/* Top Header & Progress Bar */}
            <div className="shrink-0">
              <GameHeader
                currentLevelIndex={currentLevelIndex}
                totalLevels={TOTAL_LEVELS_PER_MATCH}
                score={score}
                scoreDelta={scoreDelta}
                category={activeCategory}
                mode={gameMode}
                isZoomMode={isZoomMode}
                onToggleZoom={() => setIsZoomMode(!isZoomMode)}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                onSpeakWord={handleSpeakWord}
                onQuitToMenu={handleReturnToMenu}
                onRestartGame={handleRestartGame}
                onOpenLeaderboard={() => setIsLeaderboardModalOpen(true)}
                teamMode={teamMode}
                teams={teams}
                activeTeamIndex={activeTeamIndex}
                onSwitchActiveTeam={(idx) => setActiveTeamIndex(idx)}
              />
            </div>

            {/* Zero-Scroll Dashboard Container (Max-Width 98vw; Height calc(100vh - 80px); overflow: hidden) */}
            <div 
              id="zero-scroll-game-dashboard"
              className="w-full max-w-[98vw] mx-auto flex-1 p-2 sm:p-3 overflow-hidden flex flex-col"
              style={{ maxHeight: 'calc(100vh - 85px)' }}
            >
              {/* 2-Column Grid: Left Workspace (70%) + Right Hints Sidebar (30%) */}
              <div className="grid grid-cols-1 lg:grid-cols-10 gap-2.5 sm:gap-3 w-full h-full min-h-0 flex-1 items-stretch">
                
                {/* LEFT WORKSPACE (70% Width / 7 Cols in lg Grid) */}
                <div className="lg:col-span-7 flex flex-col gap-2 sm:gap-2.5 h-full min-h-0 justify-between">
                  
                  {/* Top Split: Top-Left Hangman (approx 45%) & Top-Right Target Word (approx 55%) */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-2.5 flex-1 min-h-0 items-stretch">
                    
                    {/* Top-Left Box: Hangman Animation & Attempts Counter (5 cols) */}
                    <div className="sm:col-span-5 h-full min-h-0 flex flex-col">
                      <HangmanCanvas
                        wrongGuessesCount={wrongGuessesCount}
                        maxLives={MAX_LIVES}
                        isZoomMode={isZoomMode}
                      />
                    </div>

                    {/* Top-Right Box: Target Word Letter Slots Card (7 cols) */}
                    <div className="sm:col-span-7 h-full min-h-0 rounded-2xl bg-white border border-[#E5E0D8] p-3 sm:p-4 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col justify-between items-center text-center">
                      <div className="w-full flex items-center justify-between border-b border-[#E5E0D8] pb-1.5 px-1">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#1B4332]" /> Target Phrase:
                        </span>
                        <div className="flex items-center gap-1 text-[11px] font-bold text-[#1B4332] bg-[#E8F5E9] px-2 py-0.5 rounded-full border border-[#C8E6C9]">
                          <span>{currentLevel?.word.replace(/[^A-Z0-9]/gi, '').length} Letters</span>
                        </div>
                      </div>

                      {/* Word Slots Container with Dynamic Sizing */}
                      <div className="flex-1 w-full flex items-center justify-center py-1 overflow-hidden">
                        {currentLevel && (
                          <WordSlots
                            word={currentLevel.word}
                            guessedLetters={guessedLetters}
                            revealAll={gameStatus === 'LEVEL_FAILED'}
                            isZoomMode={isZoomMode}
                          />
                        )}
                      </div>

                      {/* Quick Instruction / Status */}
                      <div className="w-full pt-1.5 border-t border-[#E5E0D8] text-[11px] text-slate-500 font-medium flex items-center justify-between px-1">
                        <span>Click keyboard letters below or type on your physical keyboard</span>
                        <button
                          type="button"
                          onClick={handleSpeakWord}
                          className="text-[#1B4332] hover:text-[#2D6A4F] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3" /> Audio Pronounce
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Box: QWERTY Virtual Keyboard Card spanning entire Left Workspace */}
                  <div className="w-full rounded-2xl bg-white border border-[#E5E0D8] p-2 sm:p-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.04)] shrink-0">
                    {currentLevel && (
                      <VirtualKeyboard
                        onLetterClick={handleLetterClick}
                        guessedLetters={guessedLetters}
                        targetWord={currentLevel.word}
                        disabled={gameStatus !== 'PLAYING'}
                        isZoomMode={isZoomMode}
                      />
                    )}
                  </div>
                </div>

                {/* RIGHT SIDEBAR (30% Width / 3 Cols in lg Grid) - Full Height Card dedicated entirely to Progressive Hints */}
                <div className="lg:col-span-3 h-full min-h-0 flex flex-col rounded-2xl bg-white border border-[#E5E0D8] p-3 sm:p-4 shadow-[0_4px_16px_rgba(0,0,0,0.04)] justify-between overflow-hidden">
                  
                  {/* Sidebar Header */}
                  <div className="shrink-0 flex items-center justify-between pb-2.5 border-b border-[#E5E0D8]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-[#E8F5E9] text-[#1B4332] flex items-center justify-center border border-[#C8E6C9]">
                        <Lightbulb className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-extrabold text-sm text-[#1B4332] block leading-tight">
                          Progressive Hints
                        </span>
                        <span className="text-[10px] text-slate-500">
                          Always Clickable Teacher Controls
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-extrabold px-2 py-0.5 bg-[#FAF7F2] text-[#8A5A36] rounded-md border border-[#E5E0D8]">
                      {revealedHints.size}/3 Active
                    </span>
                  </div>

                  {/* 3 Always-Clickable Hint Buttons Stacked/Row */}
                  <div className="shrink-0 grid grid-cols-3 gap-1.5 my-2.5" id="hint-buttons-group">
                    <button
                      type="button"
                      id="btn-hint-1"
                      onClick={() => handleToggleHint(1)}
                      disabled={false}
                      className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all border ${
                        revealedHints.has(1)
                          ? 'bg-[#1B4332] text-white border-[#133027] shadow-sm'
                          : 'bg-[#FAF7F2] text-[#1B4332] border-[#E5E0D8] hover:bg-[#E8F5E9]'
                      }`}
                      title="Hint 1: Meaning & Definition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span className="text-[11px]">💡 Hint 1</span>
                    </button>

                    <button
                      type="button"
                      id="btn-hint-2"
                      onClick={() => handleToggleHint(2)}
                      disabled={false}
                      className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all border ${
                        revealedHints.has(2)
                          ? 'bg-[#1B4332] text-white border-[#133027] shadow-sm'
                          : 'bg-[#FAF7F2] text-[#1B4332] border-[#E5E0D8] hover:bg-[#E8F5E9]'
                      }`}
                      title="Hint 2: Grammar & Letter Boundaries"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span className="text-[11px]">💡 Hint 2</span>
                    </button>

                    <button
                      type="button"
                      id="btn-hint-3"
                      onClick={() => handleToggleHint(3)}
                      disabled={false}
                      className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all border ${
                        revealedHints.has(3)
                          ? 'bg-[#1B4332] text-white border-[#133027] shadow-sm'
                          : 'bg-[#FAF7F2] text-[#1B4332] border-[#E5E0D8] hover:bg-[#E8F5E9]'
                      }`}
                      title="Hint 3: Example Context Sentence"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span className="text-[11px]">💡 Hint 3</span>
                    </button>
                  </div>

                  {/* Large Clear Text Box below where revealed hint content displays */}
                  <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5E0D8]">
                    {revealedHints.size === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center p-3 text-slate-400 gap-1.5">
                        <HelpCircle className="w-7 h-7 opacity-35 text-[#1B4332]" />
                        <p className="text-xs font-bold text-slate-700">
                          All Hints Concealed
                        </p>
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          Click any hint button above to reveal clues for your online students.
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Hint 1 Display */}
                        {revealedHints.has(1) && currentLevel && (
                          <div className="p-2.5 rounded-lg bg-white border border-[#C8E6C9] shadow-xs text-xs text-slate-800 animate-fade-in">
                            <span className="font-extrabold text-[#1B4332] uppercase tracking-wider text-[10px] block mb-0.5 flex items-center gap-1">
                              <BookOpen className="w-3 h-3 text-[#1B4332]" /> Hint 1 • Definition:
                            </span>
                            <p className="leading-relaxed font-medium">
                              {getAlwaysValidHint(1, currentLevel.hint1, currentLevel.word, currentLevel.category)}
                            </p>
                          </div>
                        )}

                        {/* Hint 2 Display */}
                        {revealedHints.has(2) && currentLevel && (
                          <div className="p-2.5 rounded-lg bg-white border border-[#FFE082] shadow-xs text-xs text-slate-800 animate-fade-in">
                            <span className="font-extrabold text-[#B78103] uppercase tracking-wider text-[10px] block mb-0.5 flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-[#B78103]" /> Hint 2 • Grammatical Clue:
                            </span>
                            <p className="leading-relaxed font-medium">
                              {getAlwaysValidHint(2, currentLevel.hint2, currentLevel.word, currentLevel.category)}
                            </p>
                          </div>
                        )}

                        {/* Hint 3 Display */}
                        {revealedHints.has(3) && currentLevel && (
                          <div className="p-2.5 rounded-lg bg-white border border-[#BBF7D0] shadow-xs text-xs text-slate-800 animate-fade-in">
                            <span className="font-extrabold text-[#166534] uppercase tracking-wider text-[10px] block mb-0.5 flex items-center gap-1">
                              <FileText className="w-3 h-3 text-[#166534]" /> Hint 3 • Context Sentence:
                            </span>
                            <p className="leading-relaxed font-medium italic">
                              "{getAlwaysValidHint(3, currentLevel.hint3, currentLevel.word, currentLevel.category)}"
                            </p>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Dramatic Low-Lives Alert Footer */}
                  {wrongGuessesCount >= 4 && wrongGuessesCount < MAX_LIVES ? (
                    <div className="shrink-0 mt-2 p-2 rounded-xl bg-[#FFEBEE] border border-[#FFCDD2] flex items-center justify-between text-[#C62828] text-xs font-bold animate-pulse">
                      <span className="flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5" /> {MAX_LIVES - wrongGuessesCount} Attempt(s) Left!
                      </span>
                      <span className="text-[9px] uppercase tracking-wider">Tension Active</span>
                    </div>
                  ) : (
                    <div className="shrink-0 mt-2 text-center text-[10px] text-slate-400 font-medium">
                      Zero-Scroll Teacher Dashboard • Zoom Screen Ready
                    </div>
                  )}
                </div>
              </div>
            </div>
          </main>
        )}
      </div>

      {/* Modals */}
      <SheetConfigModal
        isOpen={isSheetModalOpen}
        onClose={() => setIsSheetModalOpen(false)}
        currentUrl={sheetUrl}
        onSaveUrl={handleSaveSheetUrl}
        isLoading={isLoadingSheet}
      />

      {currentLevel && (
        <LevelResultModal
          isOpen={isResultModalOpen}
          isWin={lastLevelWon}
          levelData={currentLevel}
          scoreAdded={lastScoreAdded}
          currentLevelIndex={currentLevelIndex}
          totalLevels={TOTAL_LEVELS_PER_MATCH}
          onNextLevel={handleNextLevel}
          onSpeakWord={handleSpeakWord}
        />
      )}

      <GrandVictoryModal
        isOpen={isGrandVictoryModalOpen}
        score={score}
        levelsCleared={levelsCleared}
        totalLevels={TOTAL_LEVELS_PER_MATCH}
        category={activeCategory}
        mode={gameMode}
        livesRemaining={Math.max(0, MAX_LIVES - wrongGuessesCount)}
        onRestartGame={handleRestartGame}
        onReturnToMenu={handleReturnToMenu}
        onSaveToLeaderboard={handleSaveToLeaderboard}
        onOpenLeaderboard={() => setIsLeaderboardModalOpen(true)}
      />

      <LeaderboardModal
        isOpen={isLeaderboardModalOpen}
        onClose={() => setIsLeaderboardModalOpen(false)}
        entries={leaderboard}
        onClearLeaderboard={handleClearLeaderboard}
      />
    </div>
  );
}

export default App;
