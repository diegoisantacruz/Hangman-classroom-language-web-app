import React from 'react';

interface WordSlotsProps {
  word: string;
  guessedLetters: Set<string>;
  revealAll?: boolean;
  isZoomMode?: boolean;
}

export const WordSlots: React.FC<WordSlotsProps> = ({
  word,
  guessedLetters,
  revealAll = false,
  isZoomMode = false,
}) => {
  // Split phrase by whitespace to keep multi-word chunks together neatly
  const cleanWord = word.trim();
  const words = cleanWord.split(/\s+/);
  const totalLetters = cleanWord.replace(/[^A-Z0-9]/gi, '').length;
  const longestWordLen = Math.max(...words.map(w => w.length), 0);

  // Dynamic slot sizing to comfortably fit long phrases like "INFLUENTIAL SONGWRITER" on any viewport
  let slotSizeClass = 'w-9 h-11 sm:w-11 sm:h-14 text-lg sm:text-2xl rounded-xl';
  if (totalLetters > 16 || longestWordLen >= 11) {
    slotSizeClass = isZoomMode
      ? 'w-8 h-10 sm:w-10 sm:h-12 text-base sm:text-xl rounded-lg'
      : 'w-7 h-9 sm:w-8 sm:h-11 text-sm sm:text-lg rounded-md';
  } else if (totalLetters > 10 || longestWordLen >= 8) {
    slotSizeClass = isZoomMode
      ? 'w-10 h-12 sm:w-12 sm:h-15 text-xl sm:text-3xl rounded-xl'
      : 'w-8 h-11 sm:w-10 sm:h-13 text-base sm:text-2xl rounded-lg';
  } else {
    slotSizeClass = isZoomMode
      ? 'w-12 h-14 sm:w-14 sm:h-16 text-2xl sm:text-3xl rounded-2xl'
      : 'w-10 h-12 sm:w-12 sm:h-14 text-xl sm:text-2xl rounded-xl';
  }

  return (
    <div
      id="word-slots-container"
      className="w-full flex flex-wrap items-center justify-center content-center gap-y-2 sm:gap-y-3 gap-x-3 sm:gap-x-5 px-2 py-1 select-none"
    >
      {words.map((subWord, wordIndex) => (
        <div
          key={`subword-${wordIndex}`}
          id={`subword-group-${wordIndex}`}
          className="flex items-center justify-center gap-1 sm:gap-1.5 flex-nowrap"
        >
          {subWord.split('').map((char, charIndex) => {
            const isLetter = /[A-Z0-9ÁÉÍÓÚÑÜ]/i.test(char);
            const isGuessed = guessedLetters.has(char.toUpperCase());
            const isVisible = !isLetter || isGuessed || revealAll;
            const wasMissed = revealAll && !isGuessed && isLetter;

            if (!isLetter) {
              // Special punctuation like hyphen, apostrophe, etc.
              return (
                <div
                  key={`char-${wordIndex}-${charIndex}`}
                  className="flex items-center justify-center text-[#1B4332] font-black text-xl sm:text-2xl px-0.5"
                >
                  {char}
                </div>
              );
            }

            return (
              <div
                key={`char-${wordIndex}-${charIndex}`}
                id={`slot-${wordIndex}-${charIndex}`}
                className={`flex flex-col items-center justify-center font-display font-extrabold select-none transition-all duration-150 ${slotSizeClass} ${
                  isVisible
                    ? wasMissed
                      ? 'bg-[#FFEBEE] border-2 border-[#C62828] text-[#C62828] shadow-sm'
                      : 'bg-[#E8F5E9] border-2 border-[#1B4332] text-[#1B4332] shadow-sm'
                    : 'bg-[#FFFFFF] border-2 border-[#E5E0D8] border-b-4 border-b-[#1B4332] text-transparent shadow-sm hover:border-[#1B4332]/50'
                }`}
              >
                <span
                  className={`${
                    isVisible ? 'animate-letter-pop inline-block' : 'opacity-0'
                  }`}
                >
                  {char.toUpperCase()}
                </span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
