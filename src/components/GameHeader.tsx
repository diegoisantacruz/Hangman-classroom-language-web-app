import React from 'react';
import { 
  Trophy, 
  Volume2, 
  VolumeX, 
  Tv, 
  Volume1, 
  RotateCcw, 
  Home, 
  Sparkles,
  Users,
  Lightbulb
} from 'lucide-react';
import { TeamMode, TeamScore } from '../types';

interface GameHeaderProps {
  currentLevelIndex: number; // 0 to 7 (8 levels total)
  totalLevels: number; // 8
  score: number;
  scoreDelta: { value: number; id: number } | null;
  category: string;
  mode: string;
  isZoomMode: boolean;
  onToggleZoom: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onSpeakWord: () => void;
  onQuitToMenu: () => void;
  onRestartGame: () => void;
  onOpenLeaderboard: () => void;
  teamMode: TeamMode;
  teams: TeamScore[];
  activeTeamIndex: number;
  onSwitchActiveTeam: (index: number) => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  currentLevelIndex,
  totalLevels,
  score,
  scoreDelta,
  category,
  isZoomMode,
  onToggleZoom,
  isMuted,
  onToggleMute,
  onSpeakWord,
  onQuitToMenu,
  onRestartGame,
  onOpenLeaderboard,
  teamMode,
  teams,
  activeTeamIndex,
  onSwitchActiveTeam,
}) => {
  return (
    <header
      id="game-header"
      className="w-full bg-white border-b border-[#E5E0D8] px-3 sm:px-6 py-3 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col gap-2.5"
    >
      {/* Top Row: Navigation, Category Badge, Pronounce & Action Tools */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Menu & Reset */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            id="btn-back-menu"
            onClick={onQuitToMenu}
            className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#E8F5E9] text-[#1B4332] text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors border border-[#E5E0D8]"
            title="Return to Setup Menu"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Menu</span>
          </button>

          <button
            type="button"
            onClick={onRestartGame}
            className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#E8F5E9] text-[#1B4332] text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors border border-[#E5E0D8]"
            title="Restart current 8-level match"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div className="h-6 w-px bg-[#E5E0D8] mx-1" />

          {/* Topic Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5E9] border border-[#C8E6C9] text-[#1B4332] text-xs sm:text-sm font-extrabold max-w-[200px] sm:max-w-xs truncate shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#1B4332] shrink-0" />
            <span className="truncate">{category}</span>
          </div>
        </div>

        {/* Right: Audio Pronounce, Leaderboard, Zoom, Mute */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            id="btn-speak-word"
            onClick={onSpeakWord}
            className="px-3 py-1.5 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-all active:scale-95 border border-[#133027]"
            title="Pronounce word with Text-To-Speech for ESL listening"
          >
            <Volume1 className="w-4 h-4" />
            <span className="hidden md:inline">Pronounce</span>
          </button>

          <button
            type="button"
            id="btn-header-leaderboard"
            onClick={onOpenLeaderboard}
            className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#E8F5E9] text-[#1B4332] border border-[#E5E0D8] text-xs font-bold flex items-center gap-1 cursor-pointer transition-all shadow-xs"
            title="View Classroom Leaderboard"
          >
            <Trophy className="w-4 h-4 text-[#C28B56]" />
            <span className="hidden sm:inline">Scores</span>
          </button>

          <button
            type="button"
            id="btn-toggle-zoom"
            onClick={onToggleZoom}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer border transition-all ${
              isZoomMode
                ? 'bg-[#1B4332] text-white border-[#133027] shadow-sm'
                : 'bg-white text-slate-700 border-[#E5E0D8] hover:bg-slate-50'
            }`}
            title="Toggle extra-large fonts for Zoom / projector display"
          >
            <Tv className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Zoom</span>
          </button>

          <button
            type="button"
            id="btn-toggle-mute"
            onClick={onToggleMute}
            className="p-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-[#E5E0D8] cursor-pointer transition-colors"
            title={isMuted ? 'Unmute Game Sounds' : 'Mute Game Sounds'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-[#C62828]" /> : <Volume2 className="w-4 h-4 text-[#1B4332]" />}
          </button>
        </div>
      </div>

      {/* Bottom Row: Level Progression & Score / Team Tracker */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E0D8]">
        {/* Level Progression Dots (Level 1 of 8) */}
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-600">
            Level {currentLevelIndex + 1} of {totalLevels}
          </span>
          <div className="flex items-center gap-1 sm:gap-1.5" id="level-dots-container">
            {Array.from({ length: totalLevels }).map((_, idx) => {
              const isPast = idx < currentLevelIndex;
              const isCurrent = idx === currentLevelIndex;
              return (
                <div
                  key={`level-dot-${idx}`}
                  id={`level-dot-${idx}`}
                  className={`transition-all duration-300 rounded-full ${
                    isCurrent
                      ? 'w-6 h-2.5 sm:w-8 sm:h-3 bg-[#1B4332] shadow-[0_0_8px_rgba(27,67,50,0.5)]'
                      : isPast
                      ? 'w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#2D6A4F]'
                      : 'w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#E5E0D8]'
                  }`}
                  title={`Level ${idx + 1}`}
                />
              );
            })}
          </div>
        </div>

        {/* Score & Team Tracker */}
        {teamMode === 'SOLO' ? (
          <div className="relative flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-xl bg-[#FAF7F2] border border-[#E5E0D8]">
              <Trophy className="w-4 h-4 text-[#C28B56]" />
              <span className="text-xs uppercase font-bold text-slate-500">Score:</span>
              <span
                id="current-score-display"
                className="text-base sm:text-xl font-mono font-extrabold text-[#1B4332]"
              >
                {score} pts
              </span>
            </div>

            {/* Score Delta Animation */}
            {scoreDelta && (
              <span
                key={scoreDelta.id}
                className={`absolute -bottom-5 right-2 text-xs font-extrabold font-mono animate-bounce ${
                  scoreDelta.value > 0 ? 'text-[#1B4332]' : 'text-[#C62828]'
                }`}
              >
                {scoreDelta.value > 0 ? `+${scoreDelta.value}` : `${scoreDelta.value}`}
              </span>
            )}
          </div>
        ) : (
          /* Multi-team score buttons */
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1 rounded-xl border border-[#E5E0D8]">
            {teams.map((team, idx) => (
              <button
                key={team.name}
                type="button"
                onClick={() => onSwitchActiveTeam(idx)}
                className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTeamIndex === idx
                    ? 'bg-[#1B4332] text-white shadow-xs ring-1 ring-[#133027]'
                    : 'text-slate-600 hover:text-[#1B4332]'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{team.name}:</span>
                <span className="font-mono font-extrabold">{team.score}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
