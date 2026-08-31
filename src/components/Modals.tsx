import React, { useState } from 'react';
import { 
  Trophy, 
  Sparkles, 
  RotateCcw, 
  ArrowRight, 
  Volume2, 
  Database, 
  X, 
  Check, 
  ExternalLink, 
  Award,
  AlertCircle,
  HelpCircle,
  BookOpen,
  Calendar,
  Trash2,
  Medal,
  Users,
  PlusCircle,
  MinusCircle,
  HelpCircle as QuestionIcon
} from 'lucide-react';
import { LevelData, LeaderboardEntry } from '../types';
import { DEFAULT_SHEET_URL } from '../data/defaultData';
import { getLinguisticData } from '../utils/linguistics';

// --- SHEET CONFIG MODAL ---
interface SheetConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUrl: string;
  onSaveUrl: (newUrl: string) => void;
  isLoading: boolean;
}

export const SheetConfigModal: React.FC<SheetConfigModalProps> = ({
  isOpen,
  onClose,
  currentUrl,
  onSaveUrl,
  isLoading,
}) => {
  const [inputUrl, setInputUrl] = useState(currentUrl);

  if (!isOpen) return null;

  const handleResetDefault = () => {
    setInputUrl(DEFAULT_SHEET_URL);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      onSaveUrl(inputUrl.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-[#E5E0D8] rounded-3xl p-6 max-w-lg w-full shadow-[0_12px_40px_rgba(0,0,0,0.15)] flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#E8F5E9] text-[#1B4332] flex items-center justify-center border border-[#C8E6C9]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg text-[#1B4332]">
                Google Sheet Connection
              </h3>
              <p className="text-xs text-slate-500">
                Connect your custom ESL vocabulary Google Spreadsheet
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <div>
            <label htmlFor="sheet-url-input" className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wider">
              Google Sheet URL:
            </label>
            <input
              id="sheet-url-input"
              type="url"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/.../edit"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1B4332] text-[#1B4332] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
            />
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetDefault}
              className="text-xs text-[#1B4332] hover:text-[#2D6A4F] font-bold underline cursor-pointer"
            >
              Reset to Vocábito Default Sheet
            </button>
          </div>

          <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#E5E0D8] text-xs text-slate-600 space-y-1.5">
            <p className="font-bold text-[#1B4332] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Required Column Order:
            </p>
            <p className="font-mono text-[11px] bg-white p-2 rounded-lg border border-[#E5E0D8] text-slate-700">
              [Mode, Category_Or_Lesson, Word, Hint1, Hint2, Hint3]
            </p>
            <p className="text-[11px] text-slate-500">
              Ensure Google Sheet is set to <strong>"Anyone with the link can view"</strong>.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E5E0D8]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
            >
              {isLoading ? 'Syncing...' : 'Sync & Save Sheet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- ENRICHED POST-WORD LEARNING SCREEN MODAL ---
interface LevelResultModalProps {
  isOpen: boolean;
  isWin: boolean;
  levelData: LevelData;
  scoreAdded: number;
  currentLevelIndex: number;
  totalLevels: number;
  onNextLevel: () => void;
  onSpeakWord: () => void;
}

export const LevelResultModal: React.FC<LevelResultModalProps> = ({
  isOpen,
  isWin,
  levelData,
  scoreAdded,
  currentLevelIndex,
  totalLevels,
  onNextLevel,
  onSpeakWord,
}) => {
  if (!isOpen) return null;

  const isLastLevel = currentLevelIndex >= totalLevels - 1;
  const linguistic = getLinguisticData(levelData.word, levelData.category);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div className="bg-white border border-[#E5E0D8] rounded-3xl p-5 sm:p-6 max-w-xl w-full shadow-[0_16px_48px_rgba(0,0,0,0.2)] flex flex-col gap-3.5 my-auto max-h-[95vh] overflow-y-auto">
        {/* Banner */}
        <div
          className={`p-3.5 rounded-2xl flex items-center justify-between ${
            isWin
              ? 'bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9]'
              : 'bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black shrink-0 ${
                isWin ? 'bg-[#1B4332] text-white' : 'bg-[#C62828] text-white'
              }`}
            >
              {isWin ? <Trophy className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-display font-extrabold text-base sm:text-lg">
                {isWin ? 'Vocabulary Mastered!' : 'Target Word Incomplete'}
              </h3>
              <p className="text-xs font-semibold opacity-90">
                {isWin
                  ? `+${scoreAdded} Points Added`
                  : 'Study the pronunciation and usage scaffold below!'}
              </p>
            </div>
          </div>

          <span className="text-xs font-extrabold px-3 py-1 bg-white/80 rounded-full border border-black/5 shrink-0">
            Level {currentLevelIndex + 1}/{totalLevels}
          </span>
        </div>

        {/* Target Word, IPA & Audio Pronounce Bar */}
        <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5E0D8] flex flex-col gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-0.5">
                Target Vocabulary & Phonetics
              </span>
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1B4332] tracking-wide">
                  {levelData.word}
                </h2>
                <span className="font-mono text-sm sm:text-base font-bold text-[#8A5A36] bg-[#F5EBE1] px-2.5 py-0.5 rounded-lg border border-[#E8D7C7]">
                  {linguistic.ipa}
                </span>
              </div>
            </div>

            <button
              type="button"
              id="modal-btn-pronounce"
              onClick={onSpeakWord}
              className="px-3 py-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-all shrink-0 border border-[#133027]"
              title="Listen to native audio pronunciation"
            >
              <Volume2 className="w-4 h-4" />
              <span>Listen 🔊</span>
            </button>
          </div>

          {/* Meaning & Spanish Translation */}
          <div className="pt-2 border-t border-[#E5E0D8] flex flex-col gap-1 text-xs text-slate-700">
            <p className="leading-relaxed">
              <strong className="text-[#1B4332]">English Meaning:</strong>{' '}
              {levelData.hint1 || linguistic.definition}
            </p>
            <p className="text-[#8A5A36] font-semibold">
              <strong className="text-[#1B4332]">Traducción al español:</strong> ({linguistic.spanish})
            </p>
          </div>
        </div>

        {/* 3-Pattern Sentence Scaffold Box (+, -, ?) */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#E5E0D8] shadow-xs flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#1B4332]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1B4332]">
              3-Pattern Sentence Scaffold Box:
            </span>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            {/* Positive (+) */}
            <div className="p-2.5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-start gap-2 text-slate-800">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#166534] text-white text-xs font-black shrink-0">
                +
              </span>
              <div className="flex-1">
                <span className="font-bold text-[#166534] mr-1.5 uppercase text-[10px] tracking-wider block sm:inline">
                  Positive (+):
                </span>
                <span className="font-medium">{linguistic.positiveSentence}</span>
              </div>
            </div>

            {/* Negative (-) */}
            <div className="p-2.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2 text-slate-800">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#991B1B] text-white text-xs font-black shrink-0">
                −
              </span>
              <div className="flex-1">
                <span className="font-bold text-[#991B1B] mr-1.5 uppercase text-[10px] tracking-wider block sm:inline">
                  Negative (−):
                </span>
                <span className="font-medium">{linguistic.negativeSentence}</span>
              </div>
            </div>

            {/* Question (?) */}
            <div className="p-2.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-start gap-2 text-slate-800">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1E40AF] text-white text-xs font-black shrink-0">
                ?
              </span>
              <div className="flex-1">
                <span className="font-bold text-[#1E40AF] mr-1.5 uppercase text-[10px] tracking-wider block sm:inline">
                  Question (?):
                </span>
                <span className="font-medium">{linguistic.questionSentence}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Step Action Button */}
        <button
          type="button"
          id="btn-modal-next-level"
          onClick={onNextLevel}
          className="w-full py-3 px-6 rounded-2xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-98 transition-all border border-[#133027]"
        >
          <span>{isLastLevel ? 'View Final Results ➔' : 'Proceed to Next Level ➔'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

// --- GRAND VICTORY & MATCH OVER MODAL ---
interface GrandVictoryModalProps {
  isOpen: boolean;
  score: number;
  levelsCleared: number;
  totalLevels: number;
  category: string;
  mode: string;
  livesRemaining: number;
  onRestartGame: () => void;
  onReturnToMenu: () => void;
  onSaveToLeaderboard: (studentName: string) => void;
  onOpenLeaderboard: () => void;
}

export const GrandVictoryModal: React.FC<GrandVictoryModalProps> = ({
  isOpen,
  score,
  levelsCleared,
  totalLevels,
  onRestartGame,
  onReturnToMenu,
  onSaveToLeaderboard,
  onOpenLeaderboard,
}) => {
  const [studentName, setStudentName] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const isPerfect = levelsCleared === totalLevels;

  const handleSaveScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentName.trim() && !isSaved) {
      onSaveToLeaderboard(studentName.trim());
      setIsSaved(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-[#E5E0D8] rounded-3xl p-6 max-w-lg w-full shadow-[0_20px_60px_rgba(0,0,0,0.25)] flex flex-col gap-4 text-center">
        {/* Animated Trophy Icon */}
        <div className="mx-auto w-20 h-20 rounded-3xl bg-[#E8F5E9] text-[#1B4332] flex items-center justify-center border-2 border-[#C8E6C9] shadow-md">
          <Trophy className="w-10 h-10 animate-bounce" />
        </div>

        <div>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1B4332]">
            {isPerfect ? '🌟 Perfect Classroom Match!' : '🎉 Match Completed!'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
            Your ESL students cleared <strong>{levelsCleared} of {totalLevels}</strong> vocabulary words!
          </p>
        </div>

        {/* Final Score Stat Box */}
        <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5E0D8] flex items-center justify-around">
          <div>
            <span className="text-xs uppercase font-bold text-slate-500 block">Total Score</span>
            <span className="font-mono font-black text-2xl sm:text-3xl text-[#1B4332]">
              {score}
            </span>
          </div>
          <div className="h-8 w-px bg-[#E5E0D8]" />
          <div>
            <span className="text-xs uppercase font-bold text-slate-500 block">Words Mastered</span>
            <span className="font-mono font-black text-2xl sm:text-3xl text-[#C28B56]">
              {levelsCleared}/{totalLevels}
            </span>
          </div>
        </div>

        {/* Save to Leaderboard Form */}
        {!isSaved ? (
          <form onSubmit={handleSaveScore} className="flex flex-col gap-2 pt-2 border-t border-[#E5E0D8]">
            <label htmlFor="student-name-input" className="text-xs font-bold text-slate-700 text-left block uppercase tracking-wider">
              Enter Student or Team Name for Leaderboard:
            </label>
            <div className="flex gap-2">
              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Diego / Team Alpha"
                required
                maxLength={30}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1B4332] text-[#1B4332] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold cursor-pointer shadow-sm"
              >
                Record
              </button>
            </div>
          </form>
        ) : (
          <div className="p-3 rounded-xl bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9] text-xs font-bold flex items-center justify-center gap-2">
            <Check className="w-4 h-4" /> Score saved to Classroom Leaderboard!
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#E5E0D8]">
          <button
            type="button"
            onClick={onOpenLeaderboard}
            className="flex-1 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#E8F5E9] text-[#1B4332] border border-[#E5E0D8] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Trophy className="w-4 h-4 text-[#C28B56]" />
            <span>Leaderboard</span>
          </button>

          <button
            type="button"
            onClick={onRestartGame}
            className="flex-1 py-3 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>

          <button
            type="button"
            onClick={onReturnToMenu}
            className="py-3 px-4 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs cursor-pointer"
          >
            Menu
          </button>
        </div>
      </div>
    </div>
  );
};

// --- LEADERBOARD MODAL ---
interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: LeaderboardEntry[];
  onClearLeaderboard: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  entries,
  onClearLeaderboard,
}) => {
  const [filter, setFilter] = useState<'ALL' | 'MONTH' | 'WEEK'>('ALL');

  if (!isOpen) return null;

  const now = Date.now();
  const filteredEntries = entries.filter((entry) => {
    if (filter === 'WEEK') {
      return now - entry.timestamp <= 7 * 24 * 60 * 60 * 1000;
    }
    if (filter === 'MONTH') {
      return now - entry.timestamp <= 30 * 24 * 60 * 60 * 1000;
    }
    return true;
  });

  const sortedEntries = [...filteredEntries].sort((a, b) => b.score - a.score);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-[#E5E0D8] rounded-3xl p-6 max-w-xl w-full shadow-[0_20px_60px_rgba(0,0,0,0.2)] flex flex-col gap-4 max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E0D8]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#E8F5E9] text-[#1B4332] flex items-center justify-center border border-[#C8E6C9]">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg text-[#1B4332]">
                Classroom Leaderboard
              </h3>
              <p className="text-xs text-slate-500">
                Top student and team performances
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Time Filters */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1 rounded-xl border border-[#E5E0D8]">
            <button
              type="button"
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                filter === 'ALL'
                  ? 'bg-[#1B4332] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1B4332]'
              }`}
            >
              All-Time
            </button>
            <button
              type="button"
              onClick={() => setFilter('MONTH')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                filter === 'MONTH'
                  ? 'bg-[#1B4332] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1B4332]'
              }`}
            >
              This Month
            </button>
            <button
              type="button"
              onClick={() => setFilter('WEEK')}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                filter === 'WEEK'
                  ? 'bg-[#1B4332] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1B4332]'
              }`}
            >
              This Week
            </button>
          </div>

          {entries.length > 0 && (
            <button
              type="button"
              onClick={onClearLeaderboard}
              className="text-xs text-rose-600 hover:text-rose-800 font-bold flex items-center gap-1 cursor-pointer p-1.5"
              title="Clear all stored scores"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Entries List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-[220px]">
          {sortedEntries.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-400 gap-2">
              <Medal className="w-8 h-8 opacity-30 text-[#1B4332]" />
              <p className="text-xs font-semibold text-slate-600">
                No recorded scores for this period yet.
              </p>
              <p className="text-[11px] text-slate-400">
                Complete an 8-level match to post scores here!
              </p>
            </div>
          ) : (
            sortedEntries.map((entry, index) => {
              const isTop1 = index === 0;
              const isTop2 = index === 1;
              const isTop3 = index === 2;

              return (
                <div
                  key={entry.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between transition-all ${
                    isTop1
                      ? 'bg-[#FFF9C4]/60 border-[#FBC02D]'
                      : isTop2
                      ? 'bg-[#ECEFF1] border-[#B0BEC5]'
                      : isTop3
                      ? 'bg-[#EFEBE9] border-[#BCAAA4]'
                      : 'bg-white border-[#E5E0D8]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black ${
                        isTop1
                          ? 'bg-[#FBC02D] text-[#5D4037]'
                          : isTop2
                          ? 'bg-[#90A4AE] text-white'
                          : isTop3
                          ? 'bg-[#A1887F] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {index + 1}
                    </div>

                    <div>
                      <span className="font-extrabold text-sm text-[#1B4332] block">
                        {entry.name}
                      </span>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        <span>{entry.category}</span>
                        <span>•</span>
                        <span>{entry.levelsCleared}/{entry.totalLevels} Words</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-mono font-black text-base sm:text-lg text-[#1B4332] block">
                      {entry.score} pts
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Close */}
        <div className="pt-2 border-t border-[#E5E0D8] text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold cursor-pointer shadow-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
