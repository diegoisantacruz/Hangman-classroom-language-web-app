import React, { useState, useMemo, useEffect } from 'react';
import { GameMode, SheetRow, TeamMode } from '../types';
import { 
  BookOpen, 
  Layers, 
  Shuffle, 
  Play, 
  Settings, 
  Database, 
  CheckCircle2, 
  AlertCircle, 
  Volume2, 
  VolumeX, 
  Tv, 
  Users,
  Trophy,
  Sparkles
} from 'lucide-react';
import { VocabitoLogo } from './VocabitoLogo';

interface GameSetupProps {
  sheetData: SheetRow[];
  isLiveSheet: boolean;
  isLoading: boolean;
  sheetError?: string;
  onStartGame: (mode: GameMode, selectedCategory: string, teamMode: TeamMode) => void;
  onOpenSheetConfig: () => void;
  onOpenLeaderboard: () => void;
  isZoomMode: boolean;
  onToggleZoom: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const GameSetup: React.FC<GameSetupProps> = ({
  sheetData,
  isLiveSheet,
  isLoading,
  sheetError,
  onStartGame,
  onOpenSheetConfig,
  onOpenLeaderboard,
  isZoomMode,
  onToggleZoom,
  isMuted,
  onToggleMute,
}) => {
  const [selectedMode, setSelectedMode] = useState<GameMode>('LESSON');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [teamMode, setTeamMode] = useState<TeamMode>('SOLO');

  // Extract unique categories for Mode === 'KIDS'
  const kidsCategories = useMemo(() => {
    const set = new Set<string>();
    sheetData
      .filter((row) => row.mode.toUpperCase() === 'KIDS' || row.mode.toUpperCase() === 'CATEGORIES')
      .forEach((row) => set.add(row.category));
    return Array.from(set).sort();
  }, [sheetData]);

  // Extract unique lesson titles for Mode === 'LESSON'
  const lessonOptions = useMemo(() => {
    const set = new Set<string>();
    sheetData
      .filter((row) => row.mode.toUpperCase() === 'LESSON')
      .forEach((row) => set.add(row.category));
    return Array.from(set).sort();
  }, [sheetData]);

  // Set default selection when mode or options change
  useEffect(() => {
    if (selectedMode === 'KIDS' && kidsCategories.length > 0) {
      if (!selectedCategory || !kidsCategories.includes(selectedCategory)) {
        setSelectedCategory(kidsCategories[0]);
      }
    } else if (selectedMode === 'LESSON' && lessonOptions.length > 0) {
      if (!selectedCategory || !lessonOptions.includes(selectedCategory)) {
        const escobedo = lessonOptions.find(
          (l) => l.toLowerCase().includes('escobedo') || l.toLowerCase().includes('jiménez')
        );
        setSelectedCategory(escobedo || lessonOptions[0]);
      }
    } else if (selectedMode === 'RANDOM') {
      setSelectedCategory('All Curriculum Topics');
    }
  }, [selectedMode, kidsCategories, lessonOptions, selectedCategory]);

  const handleStart = () => {
    onStartGame(selectedMode, selectedCategory, teamMode);
  };

  // Count available words in the selected mode and category
  const availableWordCount = useMemo(() => {
    if (selectedMode === 'RANDOM') {
      return sheetData.length;
    }
    return sheetData.filter((r) => {
      const matchMode =
        selectedMode === 'KIDS'
          ? r.mode.toUpperCase() === 'KIDS' || r.mode.toUpperCase() === 'CATEGORIES'
          : r.mode.toUpperCase() === selectedMode;
      return matchMode && r.category === selectedCategory;
    }).length;
  }, [sheetData, selectedMode, selectedCategory]);

  return (
    <div
      id="game-setup-screen"
      className="w-full max-w-4xl mx-auto flex flex-col gap-5 sm:gap-6 py-2 px-3 sm:px-4"
    >
      {/* Top Branding Header */}
      <div className="flex flex-col items-center text-center gap-2">
        <VocabitoLogo size="lg" showText={true} />
        <p className="text-slate-600 text-sm sm:text-base max-w-xl mt-1 leading-relaxed">
          Interactive classroom vocabulary Hangman with progressive 3-hint discovery, team scoring, and live Google Sheets integration.
        </p>
      </div>

      {/* TOP: Prominent START GAME Action Button for Immediate 1-Click Launching */}
      <div className="w-full flex flex-col items-center gap-3 p-4 sm:p-5 rounded-3xl bg-white border border-[#E5E0D8] shadow-[0_6px_24px_rgba(27,67,50,0.08)]">
        <div className="w-full flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5E0D8]">
          {/* Active target badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Selected Topic:
            </span>
            <span className="px-3 py-1 rounded-full bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9] font-extrabold text-xs sm:text-sm truncate max-w-[280px]">
              {selectedCategory || 'Loading...'}
            </span>
          </div>

          {/* Quick Leaderboard Access */}
          <button
            type="button"
            id="btn-open-leaderboard-setup"
            onClick={onOpenLeaderboard}
            className="px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#E8F5E9] text-[#1B4332] border border-[#E5E0D8] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
          >
            <Trophy className="w-4 h-4 text-[#C28B56]" />
            <span>Classroom Leaderboard</span>
          </button>
        </div>

        {/* Big Start Button */}
        <button
          type="button"
          id="btn-start-game"
          onClick={handleStart}
          disabled={availableWordCount === 0}
          className="w-full max-w-lg py-4 px-8 rounded-2xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-display font-extrabold text-lg sm:text-xl shadow-[0_6px_20px_rgba(27,67,50,0.25)] hover:shadow-[0_8px_25px_rgba(27,67,50,0.35)] active:scale-98 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed border border-[#133027]"
        >
          <Play className="w-6 h-6 fill-white" />
          START 8-LEVEL MATCH
        </button>

        <p className="text-xs text-slate-500 font-medium">
          Ready to launch: <strong className="text-[#1B4332]">{selectedCategory || 'Curriculum'}</strong> ({availableWordCount} words in pool, 8 levels per game)
        </p>
      </div>

      {/* 3 Game Mode Select Cards with Clean User-Friendly Copy */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Option 1: Lesson Specific (Default) */}
        <div
          id="setup-option-lesson"
          onClick={() => setSelectedMode('LESSON')}
          className={`relative flex flex-col p-5 rounded-2xl border-2 transition-all cursor-pointer select-none bg-white ${
            selectedMode === 'LESSON'
              ? 'border-[#1B4332] shadow-[0_6px_20px_rgba(27,67,50,0.12)] ring-1 ring-[#1B4332]'
              : 'border-[#E5E0D8] hover:border-[#1B4332]/40 shadow-sm opacity-85'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9] flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            {selectedMode === 'LESSON' && (
              <span className="w-6 h-6 rounded-full bg-[#1B4332] text-white flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            )}
          </div>
          <h2 className="text-lg font-display font-extrabold text-[#1B4332] mb-1">
            Lesson Specific
          </h2>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            Select your lesson topic from the dropdown below to practice targeted curriculum vocabulary.
          </p>

          {selectedMode === 'LESSON' && (
            <div className="mt-auto flex flex-col gap-1.5 pt-2 border-t border-[#E5E0D8]">
              <label htmlFor="lesson-select" className="text-[11px] font-bold uppercase tracking-wider text-[#1B4332]">
                Select Lesson Topic:
              </label>
              <select
                id="lesson-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#1B4332] rounded-xl px-3 py-2 text-[#1B4332] font-bold text-xs focus:outline-none focus:ring-2 focus:ring-[#1B4332] cursor-pointer"
              >
                {lessonOptions.map((les) => (
                  <option key={les} value={les}>
                    {les}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Option 2: Kids Categories */}
        <div
          id="setup-option-kids"
          onClick={() => setSelectedMode('KIDS')}
          className={`relative flex flex-col p-5 rounded-2xl border-2 transition-all cursor-pointer select-none bg-white ${
            selectedMode === 'KIDS'
              ? 'border-[#1B4332] shadow-[0_6px_20px_rgba(27,67,50,0.12)] ring-1 ring-[#1B4332]'
              : 'border-[#E5E0D8] hover:border-[#1B4332]/40 shadow-sm opacity-85'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            {selectedMode === 'KIDS' && (
              <span className="w-6 h-6 rounded-full bg-[#1B4332] text-white flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            )}
          </div>
          <h2 className="text-lg font-display font-extrabold text-[#1B4332] mb-1">
            Category Themes
          </h2>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            Select your vocabulary topic from the dropdown below (Animals, Food, Jobs, Nature, etc.).
          </p>

          {selectedMode === 'KIDS' && (
            <div className="mt-auto flex flex-col gap-1.5 pt-2 border-t border-[#E5E0D8]">
              <label htmlFor="category-select" className="text-[11px] font-bold uppercase tracking-wider text-[#1B4332]">
                Select Theme Topic:
              </label>
              <select
                id="category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#1B4332] rounded-xl px-3 py-2 text-[#1B4332] font-bold text-xs focus:outline-none focus:ring-2 focus:ring-[#1B4332] cursor-pointer"
              >
                {kidsCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Option 3: Random Mode */}
        <div
          id="setup-option-random"
          onClick={() => setSelectedMode('RANDOM')}
          className={`relative flex flex-col p-5 rounded-2xl border-2 transition-all cursor-pointer select-none bg-white ${
            selectedMode === 'RANDOM'
              ? 'border-[#1B4332] shadow-[0_6px_20px_rgba(27,67,50,0.12)] ring-1 ring-[#1B4332]'
              : 'border-[#E5E0D8] hover:border-[#1B4332]/40 shadow-sm opacity-85'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9] flex items-center justify-center">
              <Shuffle className="w-5 h-5" />
            </div>
            {selectedMode === 'RANDOM' && (
              <span className="w-6 h-6 rounded-full bg-[#1B4332] text-white flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            )}
          </div>
          <h2 className="text-lg font-display font-extrabold text-[#1B4332] mb-1">
            Random Mix
          </h2>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            Random vocabulary drawn across all curriculum topics and lessons for an exciting surprise challenge.
          </p>

          {selectedMode === 'RANDOM' && (
            <div className="mt-auto p-2.5 rounded-xl bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9] text-xs font-bold text-center">
              🎲 Randomly drawing from all {sheetData.length} words
            </div>
          )}
        </div>
      </div>

      {/* Classroom Play Mode (Solo / Teams / Students vs Teacher) */}
      <div className="p-4 rounded-2xl bg-white border border-[#E5E0D8] shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E8F5E9] text-[#1B4332] flex items-center justify-center border border-[#C8E6C9]">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-sm font-extrabold text-[#1B4332] block">Classroom Play Mode</span>
            <span className="text-xs text-slate-500">Track score for solo/whole class, 2 teams, or Students vs Teacher</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1 rounded-xl border border-[#E5E0D8]">
          <button
            type="button"
            onClick={() => setTeamMode('SOLO')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              teamMode === 'SOLO'
                ? 'bg-[#1B4332] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#1B4332]'
            }`}
          >
            Solo / Class
          </button>
          <button
            type="button"
            onClick={() => setTeamMode('TEAMS')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              teamMode === 'TEAMS'
                ? 'bg-[#1B4332] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#1B4332]'
            }`}
          >
            Team A vs Team B
          </button>
          <button
            type="button"
            onClick={() => setTeamMode('CLASS_VS_TEACHER')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              teamMode === 'CLASS_VS_TEACHER'
                ? 'bg-[#1B4332] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#1B4332]'
            }`}
          >
            Students vs Teacher
          </button>
        </div>
      </div>

      {sheetError && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-[#FFF8E1] border border-[#FFE082] text-[#855300] text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{sheetError}</span>
        </div>
      )}

      {/* BOTTOM (Settings Area): Status Bar, Change Sheet Link, Zoom, Sound */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-white border border-[#E5E0D8] shadow-[0_2px_12px_rgba(0,0,0,0.03)] mt-2">
        <div className="flex items-center gap-2 flex-wrap">
          <div
            id="sheet-status-indicator"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
              isLiveSheet
                ? 'bg-[#E8F5E9] text-[#1B4332] border-[#C8E6C9]'
                : 'bg-[#FFF8E1] text-[#B78103] border-[#FFE082]'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            {isLoading
              ? 'Loading Google Sheet...'
              : isLiveSheet
              ? 'Live Google Sheet Connected'
              : 'Institutional Dataset (Ready)'}
          </div>

          <button
            type="button"
            onClick={onOpenSheetConfig}
            className="text-xs text-[#1B4332] hover:text-[#2D6A4F] font-bold flex items-center gap-1 cursor-pointer transition-colors px-2.5 py-1.5 rounded-xl hover:bg-[#E8F5E9] border border-transparent hover:border-[#C8E6C9]"
          >
            <Settings className="w-3.5 h-3.5" />
            Change Sheet Link
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleZoom}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              isZoomMode
                ? 'bg-[#1B4332] text-white border-[#133027] shadow-sm'
                : 'bg-white text-slate-700 border-[#E5E0D8] hover:bg-slate-50'
            }`}
            title="Toggle extra-large fonts optimized for Zoom & projector screen sharing"
          >
            <Tv className="w-3.5 h-3.5" />
            {isZoomMode ? 'Zoom Mode: ON' : 'Zoom Mode: OFF'}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="p-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-[#E5E0D8] transition-colors cursor-pointer"
            title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-[#C62828]" /> : <Volume2 className="w-4 h-4 text-[#1B4332]" />}
          </button>
        </div>
      </div>
    </div>
  );
};
