import React from 'react';

interface VirtualKeyboardProps {
  onLetterClick: (letter: string) => void;
  guessedLetters: Set<string>;
  targetWord: string;
  disabled?: boolean;
  isZoomMode?: boolean;
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  onLetterClick,
  guessedLetters,
  targetWord,
  disabled = false,
  isZoomMode = false,
}) => {
  // Normalize target word: handle accents by also checking base letter
  const normalizedTarget = targetWord.toUpperCase();

  const getKeyStatus = (letter: string) => {
    if (!guessedLetters.has(letter)) return 'unused';
    
    // Check direct letter match
    if (normalizedTarget.includes(letter)) return 'correct';
    
    // Check accent variants (e.g. E matches É, A matches Á, etc.)
    const accentMap: Record<string, string[]> = {
      'A': ['Á'],
      'E': ['É'],
      'I': ['Í'],
      'O': ['Ó'],
      'U': ['Ú', 'Ü'],
      'N': ['Ñ'],
    };
    if (accentMap[letter] && accentMap[letter].some(accentChar => normalizedTarget.includes(accentChar))) {
      return 'correct';
    }

    return 'wrong';
  };

  return (
    <div
      id="virtual-keyboard"
      className="w-full flex flex-col items-center justify-center gap-1.5 sm:gap-2 my-2 select-none"
    >
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div
          key={`kb-row-${rowIndex}`}
          className="flex items-center justify-center gap-1.5 sm:gap-2 w-full max-w-2xl px-1"
        >
          {row.map((letter) => {
            const status = getKeyStatus(letter);
            const isUsed = status !== 'unused';

            return (
              <button
                key={`key-${letter}`}
                id={`keyboard-key-${letter}`}
                type="button"
                disabled={disabled || isUsed}
                onClick={() => onLetterClick(letter)}
                className={`relative flex items-center justify-center font-display font-extrabold transition-all duration-150 active:scale-95 focus:outline-none cursor-pointer disabled:cursor-not-allowed ${
                  isZoomMode
                    ? 'flex-1 h-12 sm:h-15 text-lg sm:text-2xl rounded-2xl'
                    : 'flex-1 h-10 sm:h-13 text-base sm:text-xl rounded-xl'
                } ${
                  status === 'correct'
                    ? 'bg-[#E8F5E9] text-[#1B4332] border-2 border-[#1B4332] shadow-sm font-black'
                    : status === 'wrong'
                    ? 'bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2] opacity-70 line-through'
                    : 'bg-[#FFFFFF] hover:bg-[#F3EFE6] text-[#1F2937] hover:text-[#1B4332] border border-[#E5E0D8] border-b-2 border-b-[#D5CEBF] shadow-[0_2px_4px_rgba(0,0,0,0.04)] active:border-b active:translate-y-0.5'
                }`}
                aria-label={`Letter ${letter}`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};
