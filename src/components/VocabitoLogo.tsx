import React from 'react';

interface VocabitoLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const VocabitoLogo: React.FC<VocabitoLogoProps> = ({ size = 'md', showText = true }) => {
  const sizeMap = {
    sm: { box: 'w-8 h-8', vText: 'text-base', title: 'text-base', sub: 'text-[10px]' },
    md: { box: 'w-10 h-10', vText: 'text-xl', title: 'text-xl', sub: 'text-xs' },
    lg: { box: 'w-14 h-14', vText: 'text-3xl', title: 'text-3xl', sub: 'text-sm' },
  };

  const current = sizeMap[size];

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Forest Green Monogram Emblem */}
      <div
        className={`${current.box} rounded-2xl bg-[#1B4332] text-[#FAF7F2] font-black flex items-center justify-center shadow-md relative overflow-hidden shrink-0 border border-[#133027]`}
      >
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#2D6A4F] rounded-full opacity-60 pointer-events-none" />
        <span className={`${current.vText} tracking-tighter leading-none font-black font-display text-white`}>
          H
        </span>
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className={`${current.title} font-extrabold text-[#1B4332] tracking-tight leading-none`}>
              Hangman
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9] font-bold text-[10px] uppercase tracking-wider">
              Classroom
            </span>
          </div>
          <span className={`${current.sub} text-slate-500 font-medium tracking-wide mt-0.5`}>
            Inglés para personas ocupadas
          </span>
        </div>
      )}
    </div>
  );
};
