import React, { useState, useEffect } from 'react';
import {
  ThemeMode,
  GenerationMode,
  GeneratorOptions,
  LottoGame,
  LottoHistoryItem,
  TemplateConfig,
} from './types';
import { generateLottoGames, playBallPopSound } from './utils/lotto';
import { generateHtmlTemplate } from './data/defaultTemplate';
import { Header } from './components/Header';
import { LottoBall } from './components/LottoBall';
import { TicketModal } from './components/TicketModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ContactModal } from './components/ContactModal';
import { StatsCard } from './components/StatsCard';
import { CommentSection } from './components/CommentSection';
import {
  Dices,
  Sparkles,
  Sliders,
  Volume2,
  VolumeX,
  Copy,
  Check,
  RotateCcw,
  BookmarkPlus,
  Flame,
  Scale,
  Moon,
  Sun,
  Ticket,
  HelpCircle,
  Plus,
  Trash2,
} from 'lucide-react';

export default function App() {
  // Theme State: 'dark' | 'light'
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('lotto_theme_mode');
    return (saved as ThemeMode) || 'dark';
  });

  // Generator Options State
  const [options, setOptions] = useState<GeneratorOptions>({
    gameCount: 5,
    fixedNumbers: [],
    excludedNumbers: [],
    includeBonus: true,
    enableSound: true,
    dreamKeyword: '',
  });

  const [generationMode, setGenerationMode] = useState<GenerationMode>('random');
  const [games, setGames] = useState<LottoGame[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // History & Modals
  const [history, setHistory] = useState<LottoHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('lotto_history_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isTicketOpen, setIsTicketOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  // Apply theme to document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('lotto_theme_mode', theme);
  }, [theme]);

  // Persist history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lotto_history_items', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save history', e);
    }
  }, [history]);

  // Initial lotto generation on load
  useEffect(() => {
    handleGenerate();
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    const newGames = generateLottoGames(generationMode, options);

    if (options.enableSound) {
      playBallPopSound();
    }

    // Stagger ball animation
    setTimeout(() => {
      setGames(newGames);
      setIsGenerating(false);
    }, 200);
  };

  // Fixed / Excluded number selectors
  const toggleFixedNumber = (num: number) => {
    setOptions((prev) => {
      const isFixed = prev.fixedNumbers.includes(num);
      let newFixed = isFixed
        ? prev.fixedNumbers.filter((n) => n !== num)
        : [...prev.fixedNumbers, num];
      if (newFixed.length > 5) newFixed = newFixed.slice(0, 5); // Max 5 fixed

      // Cannot be in excluded list
      const newExcluded = prev.excludedNumbers.filter((n) => !newFixed.includes(n));
      return { ...prev, fixedNumbers: newFixed, excludedNumbers: newExcluded };
    });
  };

  const toggleExcludedNumber = (num: number) => {
    setOptions((prev) => {
      const isExcluded = prev.excludedNumbers.includes(num);
      const newExcluded = isExcluded
        ? prev.excludedNumbers.filter((n) => n !== num)
        : [...prev.excludedNumbers, num];

      // Cannot be in fixed list
      const newFixed = prev.fixedNumbers.filter((n) => !newExcluded.includes(n));
      return { ...prev, excludedNumbers: newExcluded, fixedNumbers: newFixed };
    });
  };

  const handleSaveToHistory = () => {
    if (games.length === 0) return;
    const newItem: LottoHistoryItem = {
      id: `hist-${Date.now()}`,
      date: new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      games: [...games],
    };
    setHistory((prev) => [newItem, ...prev]);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleCopyAll = () => {
    if (games.length === 0) return;
    const text = games
      .map(
        (g) =>
          `[${g.label}게임] ${g.numbers.map((n) => (n < 10 ? '0' + n : n)).join(' ')} + 보너스 ${
            g.bonus < 10 ? '0' + g.bonus : g.bonus
          }`
      )
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleDownloadHtmlSite = () => {
    const config: TemplateConfig = {
      title: '로또6/45 행운 번호 자동 추천기',
      subtitle: '다크 & 라이트 모드 지원 단일 페이지 웹 애플리케이션',
      preset: 'lotto',
      primaryColor: '#4f46e5',
      theme: theme,
      showHero: true,
      showFeatures: true,
      showFooter: true,
      ctaText: '로또 번호 생성',
    };
    const htmlContent = generateHtmlTemplate(config);
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col font-sans">
      {/* Header */}
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCopyAll={handleCopyAll}
        copied={copiedAll}
        onDownloadHtml={handleDownloadHtmlSite}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={history.length}
        onOpenTicketView={() => setIsTicketOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 space-y-6">

        {/* Hero Banner / Quick Controls */}
        <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
          {/* Background decorative circles */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-500/20 rounded-full blur-xl"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>원클릭 행운 번호 추첨</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                버튼 하나로 완성하는 <br className="hidden sm:inline" />
                행운의 로또 번호 자동 추출
              </h2>
              <p className="text-xs md:text-sm text-indigo-200">
                버튼을 누르면 6/45 당첨 번호 세트가 즉시 자동 생성됩니다.
              </p>
            </div>

            {/* Prominent One-Click Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full md:w-auto bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-lg py-4 px-9 rounded-2xl shadow-xl shadow-amber-500/40 transform hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 border-2 border-amber-300"
            >
              <Dices className={`w-7 h-7 ${isGenerating ? 'animate-spin text-indigo-900' : 'text-slate-900'}`} />
              <span>✨ 로또 번호 뽑기</span>
            </button>
          </div>
        </div>

        {/* Configuration Options Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 md:p-6 shadow-sm space-y-5">
          {/* Top Options Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                추천 옵션 및 모드 설정
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                게임 수량 및 조건부 가중치 모드
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Game count select */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  게임 수:
                </span>
                <select
                  value={options.gameCount}
                  onChange={(e) =>
                    setOptions((prev) => ({
                      ...prev,
                      gameCount: parseInt(e.target.value, 10),
                    }))
                  }
                  className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-xl px-3 py-2 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value={1}>1 게임 (A)</option>
                  <option value={2}>2 게임 (A~B)</option>
                  <option value={3}>3 게임 (A~C)</option>
                  <option value={4}>4 게임 (A~D)</option>
                  <option value={5}>5 게임 (A~E 세트)</option>
                </select>
              </div>

              {/* Sound Toggle */}
              <button
                onClick={() =>
                  setOptions((prev) => ({ ...prev, enableSound: !prev.enableSound }))
                }
                className={`p-2 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1 ${
                  options.enableSound
                    ? 'border-indigo-300 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-400'
                }`}
                title="볼 효과음"
              >
                {options.enableSound ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Generation Mode Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <button
              onClick={() => setGenerationMode('random')}
              className={`p-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center gap-1 border ${
                generationMode === 'random'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <Dices className="w-4 h-4" />
              <span>🎲 완전 자동</span>
            </button>

            <button
              onClick={() => setGenerationMode('custom')}
              className={`p-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center gap-1 border ${
                generationMode === 'custom'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>🎯 고정/제외수</span>
            </button>

            <button
              onClick={() => setGenerationMode('stats')}
              className={`p-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center gap-1 border ${
                generationMode === 'stats'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>📊 통계 분석</span>
            </button>

            <button
              onClick={() => setGenerationMode('balance')}
              className={`p-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center gap-1 border ${
                generationMode === 'balance'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>⚖️ 황금 밸런스</span>
            </button>

            <button
              onClick={() => setGenerationMode('dream')}
              className={`p-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center gap-1 border col-span-2 sm:col-span-1 ${
                generationMode === 'dream'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>🔮 꿈 키워드</span>
            </button>
          </div>

          {/* Extra input section for Custom Mode or Dream Mode */}
          {generationMode === 'dream' && (
            <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 animate-fade-in">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>꿈 또는 행운의 키워드 입력</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="예: 돼지, 금화, 조상님, 대박, 용꿈"
                  value={options.dreamKeyword}
                  onChange={(e) =>
                    setOptions((prev) => ({ ...prev, dreamKeyword: e.target.value }))
                  }
                  className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs rounded-xl px-3 py-2 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          )}

          {generationMode === 'custom' && (
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  고정수 지정 (최대 5개):
                </div>
                <div className="text-[11px] text-indigo-600 dark:text-indigo-400">
                  선택됨: {options.fixedNumbers.length}개
                </div>
              </div>
              {/* Ball grid 1~45 */}
              <div className="grid grid-cols-9 sm:grid-cols-15 gap-1 max-h-36 overflow-y-auto p-1">
                {Array.from({ length: 45 }, (_, idx) => idx + 1).map((n) => {
                  const isFixed = options.fixedNumbers.includes(n);
                  const isExcluded = options.excludedNumbers.includes(n);
                  return (
                    <button
                      key={n}
                      onClick={() => toggleFixedNumber(n)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${
                        isFixed
                          ? 'bg-indigo-600 text-white shadow ring-2 ring-indigo-400'
                          : isExcluded
                          ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-400 line-through'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500">
                <span>* 제외수를 지정하려면 번호를 길게 누르거나 해제하세요.</span>
                <button
                  onClick={() =>
                    setOptions((prev) => ({ ...prev, fixedNumbers: [], excludedNumbers: [] }))
                  }
                  className="text-rose-500 hover:underline text-[11px] font-semibold"
                >
                  조건 초기화
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Generated Games Display */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
              추천 로또 번호
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300">
                {games.length}개 게임
              </span>
            </h3>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyAll}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
              >
                {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedAll ? '복사 완료' : '전체 복사'}</span>
              </button>

              <button
                onClick={handleSaveToHistory}
                className="px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
              >
                {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                <span>{savedSuccess ? '저장됨!' : '기록 저장'}</span>
              </button>
            </div>
          </div>

          {/* Games Card List */}
          <div className="space-y-3">
            {games.map((game, gIdx) => (
              <div
                key={game.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 md:p-5 shadow-sm space-y-3 transform hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow">
                      {game.label}
                    </span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {game.label} 세트
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {game.createdAt}
                  </span>
                </div>

                {/* Lotto Balls Row */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 py-2 flex-wrap">
                  {game.numbers.map((num, bIdx) => (
                    <LottoBall
                      key={`${game.id}-${num}`}
                      number={num}
                      delayMs={bIdx * 80}
                      animate={!isGenerating}
                    />
                  ))}
                  <span className="text-slate-300 dark:text-slate-600 font-black text-lg px-1">
                    +
                  </span>
                  <LottoBall
                    number={game.bonus}
                    isBonus
                    delayMs={500}
                    animate={!isGenerating}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Component */}
        <StatsCard />

        {/* Real-time Community Comments */}
        <CommentSection />

        {/* Color Legend Footer */}
        <div className="bg-white/60 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-4 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-around gap-2">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block shadow"></span>
            1~10 (노랑)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-500 inline-block shadow"></span>
            11~20 (파랑)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shadow"></span>
            21~30 (빨강)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-slate-500 inline-block shadow"></span>
            31~40 (회색)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shadow"></span>
            41~45 (초록)
          </span>
        </div>
      </main>

      {/* Ticket Modal */}
      {isTicketOpen && (
        <TicketModal games={games} onClose={() => setIsTicketOpen(false)} />
      )}

      {/* History Drawer */}
      {isHistoryOpen && (
        <HistoryDrawer
          history={history}
          onClose={() => setIsHistoryOpen(false)}
          onClearAll={() => setHistory([])}
          onDeleteItem={(id) => setHistory((prev) => prev.filter((item) => item.id !== id))}
        />
      )}

      {/* Contact Partnership Modal (Formspree) */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-400 dark:text-slate-500">
        <p>&copy; {new Date().getFullYear()} 행운의 로또6/45 번호 자동 추천기. All rights reserved.</p>
        <div className="mt-2 flex items-center justify-center gap-3">
          <span className="text-[11px]">건전한 복권 문화를 응원합니다. 과도한 몰입을 피해주세요.</span>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <button
            onClick={() => setIsContactOpen(true)}
            className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold text-[11px]"
          >
            제휴/광고 문의
          </button>
        </div>
      </footer>
    </div>
  );
}
