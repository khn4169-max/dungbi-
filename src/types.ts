export type ThemeMode = 'dark' | 'light';

export type GenerationMode = 'random' | 'custom' | 'stats' | 'dream' | 'balance';

export interface LottoGame {
  id: string;
  label: string; // A, B, C, D, E
  numbers: number[]; // 6 sorted numbers
  bonus: number;
  mode: GenerationMode;
  createdAt: string;
}

export interface LottoHistoryItem {
  id: string;
  date: string;
  games: LottoGame[];
  note?: string;
}

export interface GeneratorOptions {
  gameCount: number; // 1 ~ 5
  fixedNumbers: number[]; // Max 5
  excludedNumbers: number[]; // Numbers to filter out
  includeBonus: boolean;
  enableSound: boolean;
  dreamKeyword: string;
}

export type TemplatePreset = 'lotto' | 'landing' | 'portfolio' | 'blog';

export interface TemplateConfig {
  title: string;
  subtitle: string;
  preset: TemplatePreset;
  primaryColor: string;
  theme: ThemeMode;
  showHero: boolean;
  showFeatures: boolean;
  showFooter: boolean;
  ctaText: string;
}

