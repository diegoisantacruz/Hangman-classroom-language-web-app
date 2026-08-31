import React from 'react';
import { Heart, AlertTriangle, ShieldCheck, Sparkles, Leaf } from 'lucide-react';

interface HangmanCanvasProps {
  wrongGuessesCount: number; // 0 to 6
  maxLives?: number; // default 6
  isZoomMode?: boolean;
}

export const HangmanCanvas: React.FC<HangmanCanvasProps> = ({
  wrongGuessesCount,
  maxLives = 6,
  isZoomMode = false,
}) => {
  const livesLeft = Math.max(0, maxLives - wrongGuessesCount);
  const isGameOver = livesLeft === 0;

  return (
    <div
      id="hangman-stage-card"
      className={`relative flex flex-col items-center justify-between rounded-2xl bg-white border border-[#E5E0D8] shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-all duration-300 ${
        isGameOver
          ? 'border-[#C62828] shadow-[0_4px_20px_rgba(198,40,40,0.12)]'
          : livesLeft === 1
          ? 'border-[#D4A373] shadow-[0_4px_20px_rgba(212,163,115,0.15)]'
          : 'border-[#E5E0D8]'
      } ${isZoomMode ? 'p-5 min-h-[350px]' : 'p-4 min-h-[290px]'}`}
    >
      {/* Top Status Bar with Forest Themed Lives */}
      <div className="w-full flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Attempts Left:
          </span>
          <div className="flex items-center gap-1 ml-1" id="hangman-lives-container">
            {Array.from({ length: maxLives }).map((_, idx) => {
              const isLost = idx >= livesLeft;
              return (
                <div
                  key={idx}
                  id={`hangman-leaf-${idx}`}
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isLost
                      ? 'bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2] scale-90 opacity-60'
                      : 'bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9] scale-105 shadow-sm'
                  }`}
                  title={isLost ? 'Used Attempt' : 'Active Attempt'}
                >
                  <Leaf className="w-3.5 h-3.5 fill-current" />
                </div>
              );
            })}
          </div>
        </div>

        <div
          id="hangman-lives-badge"
          className={`px-3 py-1 rounded-full text-xs font-extrabold tracking-wide uppercase flex items-center gap-1.5 border ${
            isGameOver
              ? 'bg-[#FFEBEE] text-[#C62828] border-[#FFCDD2]'
              : livesLeft === 1
              ? 'bg-[#FFF3E0] text-[#E65100] border-[#FFE0B2]'
              : 'bg-[#E8F5E9] text-[#1B4332] border-[#C8E6C9]'
          }`}
        >
          {isGameOver ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5" /> 0 Attempts Left
            </>
          ) : livesLeft === 1 ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5" /> 1 Last Chance!
            </>
          ) : (
            <>
              <ShieldCheck className="w-3.5 h-3.5" /> {livesLeft} / {maxLives} Lives
            </>
          )}
        </div>
      </div>

      {/* SVG Gallows & Hangman Figure in Vocábito Forest Styling */}
      <div className="relative w-full flex-1 flex items-center justify-center my-1">
        <svg
          id="hangman-svg"
          viewBox="0 0 280 240"
          className={`w-full max-h-[210px] transition-transform duration-300 ${
            isZoomMode ? 'scale-105' : 'scale-100'
          }`}
        >
          {/* Base Platform / Grass Mound */}
          <path
            d="M 15 220 Q 140 215 265 220"
            stroke="#1B4332"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          {/* Subtle grassy tufts */}
          <path d="M 30 220 Q 33 210 38 220" stroke="#2D6A4F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 230 220 Q 235 210 242 220" stroke="#2D6A4F" strokeWidth="2.5" fill="none" strokeLinecap="round" />

          {/* Vertical Timber Beam */}
          <line
            x1="65"
            y1="220"
            x2="65"
            y2="28"
            stroke="#2D6A4F"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Top Horizontal Beam */}
          <line
            x1="61"
            y1="32"
            x2="195"
            y2="32"
            stroke="#2D6A4F"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Timber Diagonal Support */}
          <line
            x1="65"
            y1="75"
            x2="112"
            y2="32"
            stroke="#1B4332"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Hanging Rope */}
          <line
            x1="182"
            y1="32"
            x2="182"
            y2="70"
            stroke="#C28B56"
            strokeWidth="3.5"
            strokeDasharray="4 2"
          />
          {/* Noose Loop */}
          <ellipse
            cx="182"
            cy="73"
            rx="5.5"
            ry="6.5"
            fill="none"
            stroke="#A36B3B"
            strokeWidth="3"
          />

          {/* HANGMAN BODY PARTS (Step-by-step in Vocábito character design) */}

          {/* Step 1: Head (wrongGuessesCount >= 1) */}
          {wrongGuessesCount >= 1 && (
            <g id="hangman-part-head" className="transition-all duration-300">
              <circle
                cx="182"
                cy="92"
                r="18"
                fill="#FFF9C4"
                stroke="#1B4332"
                strokeWidth="3"
              />
              {/* Face expression */}
              {isGameOver ? (
                // Dead eyes X X
                <g stroke="#C62828" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="174" y1="86" x2="179" y2="91" />
                  <line x1="179" y1="86" x2="174" y2="91" />
                  <line x1="185" y1="86" x2="190" y2="91" />
                  <line x1="190" y1="86" x2="185" y2="91" />
                  {/* Sad mouth */}
                  <path d="M 176 103 Q 182 98 188 103" fill="none" stroke="#C62828" />
                </g>
              ) : livesLeft === 1 ? (
                // Worried expression
                <g stroke="#1B4332" strokeWidth="2" strokeLinecap="round">
                  <circle cx="176" cy="89" r="1.5" fill="#1B4332" />
                  <circle cx="188" cy="89" r="1.5" fill="#1B4332" />
                  <ellipse cx="182" cy="100" rx="3.5" ry="4" fill="#1B4332" />
                  {/* Sweat drop */}
                  <path d="M 199 84 Q 202 89 199 92 Q 196 89 199 84 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1" />
                </g>
              ) : (
                // Normal slightly nervous face
                <g stroke="#1B4332" strokeWidth="2" strokeLinecap="round">
                  <circle cx="176" cy="90" r="1.5" fill="#1B4332" />
                  <circle cx="188" cy="90" r="1.5" fill="#1B4332" />
                  <path d="M 178 99 Q 182 102 186 99" fill="none" />
                </g>
              )}
            </g>
          )}

          {/* Step 2: Body / Torso (wrongGuessesCount >= 2) */}
          {wrongGuessesCount >= 2 && (
            <line
              id="hangman-part-body"
              x1="182"
              y1="110"
              x2="182"
              y2="160"
              stroke="#1B4332"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}

          {/* Step 3: Left Arm (wrongGuessesCount >= 3) */}
          {wrongGuessesCount >= 3 && (
            <line
              id="hangman-part-left-arm"
              x1="182"
              y1="122"
              x2="154"
              y2="144"
              stroke="#1B4332"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}

          {/* Step 4: Right Arm (wrongGuessesCount >= 4) */}
          {wrongGuessesCount >= 4 && (
            <line
              id="hangman-part-right-arm"
              x1="182"
              y1="122"
              x2="210"
              y2="144"
              stroke="#1B4332"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}

          {/* Step 5: Left Leg (wrongGuessesCount >= 5) */}
          {wrongGuessesCount >= 5 && (
            <line
              id="hangman-part-left-leg"
              x1="182"
              y1="160"
              x2="158"
              y2="202"
              stroke="#1B4332"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}

          {/* Step 6: Right Leg (wrongGuessesCount >= 6) */}
          {wrongGuessesCount >= 6 && (
            <line
              id="hangman-part-right-leg"
              x1="182"
              y1="160"
              x2="206"
              y2="202"
              stroke="#1B4332"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}
        </svg>
      </div>

      {/* Classroom Step Counter / Prompt */}
      <div className="w-full text-center py-1">
        <p className="text-xs font-bold tracking-wider uppercase text-slate-500">
          {wrongGuessesCount === 0 && '✨ Clean Sheet! Choose your next letter.'}
          {wrongGuessesCount === 1 && '🌿 Mistake 1: Head appears.'}
          {wrongGuessesCount === 2 && '🌿 Mistake 2: Torso added.'}
          {wrongGuessesCount === 3 && '🌿 Mistake 3: Left arm drawn.'}
          {wrongGuessesCount === 4 && '🌿 Mistake 4: Right arm drawn.'}
          {wrongGuessesCount === 5 && '⚠️ Mistake 5: Danger zone! Only 1 leg remaining.'}
          {wrongGuessesCount >= 6 && '❌ 6 Mistakes: Target word missed.'}
        </p>
      </div>
    </div>
  );
};
