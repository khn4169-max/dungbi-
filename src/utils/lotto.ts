import { GeneratorOptions, LottoGame, GenerationMode } from '../types';

// Ball Color mapping based on Korea Lotto 6/45 standards
export function getBallColorClass(num: number): {
  bg: string;
  text: string;
  border: string;
  shadow: string;
  badge: string;
} {
  if (num >= 1 && num <= 10) {
    return {
      bg: 'bg-amber-400 dark:bg-amber-500',
      text: 'text-amber-950 dark:text-amber-950',
      border: 'border-amber-300 dark:border-amber-400',
      shadow: 'shadow-amber-500/30',
      badge: '1~10번 (노랑)',
    };
  } else if (num >= 11 && num <= 20) {
    return {
      bg: 'bg-blue-500 dark:bg-blue-600',
      text: 'text-white',
      border: 'border-blue-400 dark:border-blue-500',
      shadow: 'shadow-blue-500/30',
      badge: '11~20번 (파랑)',
    };
  } else if (num >= 21 && num <= 30) {
    return {
      bg: 'bg-rose-500 dark:bg-rose-600',
      text: 'text-white',
      border: 'border-rose-400 dark:border-rose-500',
      shadow: 'shadow-rose-500/30',
      badge: '21~30번 (빨강)',
    };
  } else if (num >= 31 && num <= 40) {
    return {
      bg: 'bg-slate-600 dark:bg-slate-500',
      text: 'text-white',
      border: 'border-slate-400 dark:border-slate-400',
      shadow: 'shadow-slate-500/30',
      badge: '31~40번 (회색)',
    };
  } else {
    return {
      bg: 'bg-emerald-500 dark:bg-emerald-600',
      text: 'text-white',
      border: 'border-emerald-400 dark:border-emerald-500',
      shadow: 'shadow-emerald-500/30',
      badge: '41~45번 (초록)',
    };
  }
}

// Historical frequency mock weights (based on actual frequent numbers like 34, 18, 12, 27, 43, 1, 13)
const TOP_FREQUENT_NUMBERS = [34, 18, 12, 27, 43, 1, 13, 17, 20, 33];
const LEAST_FREQUENT_NUMBERS = [9, 22, 23, 29, 32, 41, 5, 2, 28, 40];

// Simple hash from string for dream keyword
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// Generate single lotto game numbers
export function generateSingleGame(
  mode: GenerationMode,
  options: GeneratorOptions,
  gameIndex: number
): LottoGame {
  const labels = ['A', 'B', 'C', 'D', 'E'];
  const label = labels[gameIndex] || `${gameIndex + 1}`;

  // Pool of available numbers 1 ~ 45
  let available = Array.from({ length: 45 }, (_, i) => i + 1);

  // Exclude numbers specified by user
  if (options.excludedNumbers && options.excludedNumbers.length > 0) {
    available = available.filter((n) => !options.excludedNumbers.includes(n));
  }

  const selected: number[] = [];

  // 1. Add fixed numbers first if specified
  if (options.fixedNumbers && options.fixedNumbers.length > 0) {
    for (const fixed of options.fixedNumbers) {
      if (fixed >= 1 && fixed <= 45 && !selected.includes(fixed)) {
        selected.push(fixed);
      }
    }
  }

  // Remove already selected fixed numbers from available pool
  available = available.filter((n) => !selected.includes(n));

  // Mode specific logic to fill remaining up to 6 numbers
  if (mode === 'dream' && options.dreamKeyword.trim()) {
    const seed = hashString(options.dreamKeyword) + gameIndex * 1337;
    // Pseudorandom based on seed + randomness mix
    let currentSeed = seed;
    while (selected.length < 6 && available.length > 0) {
      currentSeed = (currentSeed * 9301 + 49297) % 233280;
      const idx = currentSeed % available.length;
      const num = available[idx];
      selected.push(num);
      available.splice(idx, 1);
    }
  } else if (mode === 'stats') {
    // Favor frequent numbers with 60% probability
    while (selected.length < 6 && available.length > 0) {
      const preferFrequent = Math.random() < 0.6;
      let candidatePool = available;
      if (preferFrequent) {
        const freqPool = available.filter((n) => TOP_FREQUENT_NUMBERS.includes(n));
        if (freqPool.length > 0) candidatePool = freqPool;
      }
      const randomIndex = Math.floor(Math.random() * candidatePool.length);
      const chosen = candidatePool[randomIndex];
      selected.push(chosen);
      available = available.filter((n) => n !== chosen);
    }
  } else if (mode === 'balance') {
    // Generate until odd/even is balanced (2:4, 3:3, or 4:2) and sum is between 100~175
    let attempts = 0;
    let bestPick: number[] = [];
    while (attempts < 100) {
      attempts++;
      const candidateSelected = [...selected];
      const tempAvailable = [...available];

      while (candidateSelected.length < 6 && tempAvailable.length > 0) {
        const randIdx = Math.floor(Math.random() * tempAvailable.length);
        const chosen = tempAvailable.splice(randIdx, 1)[0];
        candidateSelected.push(chosen);
      }

      const sum = candidateSelected.reduce((a, b) => a + b, 0);
      const odds = candidateSelected.filter((n) => n % 2 !== 0).length;

      if (sum >= 100 && sum <= 175 && odds >= 2 && odds <= 4) {
        bestPick = candidateSelected;
        break;
      }
      bestPick = candidateSelected;
    }
    selected.length = 0;
    selected.push(...bestPick);
  } else {
    // Pure Random or Default Custom
    while (selected.length < 6 && available.length > 0) {
      const randIdx = Math.floor(Math.random() * available.length);
      const chosen = available.splice(randIdx, 1)[0];
      selected.push(chosen);
    }
  }

  // Sort main 6 numbers ascending
  const mainNumbers = selected.slice(0, 6).sort((a, b) => a - b);

  // Select bonus number from remaining available pool
  let bonusPool = Array.from({ length: 45 }, (_, i) => i + 1).filter(
    (n) => !mainNumbers.includes(n) && !options.excludedNumbers.includes(n)
  );
  if (bonusPool.length === 0) {
    bonusPool = Array.from({ length: 45 }, (_, i) => i + 1).filter((n) => !mainNumbers.includes(n));
  }
  const bonus = bonusPool[Math.floor(Math.random() * bonusPool.length)];

  return {
    id: `game-${Date.now()}-${gameIndex}-${Math.random().toString(36).substr(2, 4)}`,
    label,
    numbers: mainNumbers,
    bonus,
    mode,
    createdAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
  };
}

// Generate full game sets
export function generateLottoGames(mode: GenerationMode, options: GeneratorOptions): LottoGame[] {
  const count = Math.min(Math.max(options.gameCount, 1), 5);
  const games: LottoGame[] = [];
  for (let i = 0; i < count; i++) {
    games.push(generateSingleGame(mode, options, i));
  }
  return games;
}

// Play web audio sound effect for ball pop
export function playBallPopSound() {
  try {
    const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    // Frequency pop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {
    // Audio context not allowed without gesture or unsupported
  }
}

// Get statistics information for display
export const LOTTO_STATS = {
  topFrequent: TOP_FREQUENT_NUMBERS,
  leastFrequent: LEAST_FREQUENT_NUMBERS,
  averageSumRange: '120 ~ 160',
  mostCommonOddEven: '3 : 3 (약 33%)',
};
