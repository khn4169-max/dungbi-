import React from 'react';
import { getBallColorClass } from '../utils/lotto';

interface LottoBallProps {
  number: number;
  size?: 'sm' | 'md' | 'lg';
  isBonus?: boolean;
  animate?: boolean;
  delayMs?: number;
}

export const LottoBall: React.FC<LottoBallProps> = ({
  number,
  size = 'md',
  isBonus = false,
  animate = true,
  delayMs = 0,
}) => {
  const colorInfo = getBallColorClass(number);

  const sizeClasses = {
    sm: 'w-7 h-7 text-xs border-2',
    md: 'w-10 h-10 md:w-11 md:h-11 text-sm md:text-base border-2',
    lg: 'w-12 h-12 md:w-14 md:h-14 text-base md:text-lg border-2',
  }[size];

  const formattedNum = number < 10 ? `0${number}` : `${number}`;

  return (
    <div className="flex flex-col items-center">
      <div
        style={{
          animationDelay: `${delayMs}ms`,
        }}
        className={`relative rounded-full font-black flex items-center justify-center shadow-lg transition-all transform ${
          colorInfo.bg
        } ${colorInfo.text} ${colorInfo.border} ${colorInfo.shadow} ${sizeClasses} ${
          animate ? 'animate-bounce-subtle' : ''
        }`}
      >
        {/* Shiny highlight overlay */}
        <div className="absolute top-1 left-2 w-2.5 h-1.5 bg-white/40 rounded-full blur-[0.5px]"></div>
        <span>{formattedNum}</span>
      </div>
      {isBonus && (
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-1">
          보너스
        </span>
      )}
    </div>
  );
};
