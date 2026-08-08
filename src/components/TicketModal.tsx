import React from 'react';
import { LottoGame } from '../types';
import { X, Printer, Copy, Check } from 'lucide-react';

interface TicketModalProps {
  games: LottoGame[];
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ games, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const text = games
      .map(
        (g) =>
          `[${g.label}] ${g.numbers.map((n) => (n < 10 ? '0' + n : n)).join('  ')} (보너스: ${
            g.bonus < 10 ? '0' + g.bonus : g.bonus
          })`
      )
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-amber-50 dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 w-full max-w-lg rounded-3xl p-6 shadow-2xl relative text-slate-900 dark:text-slate-100 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-500"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Ticket Header Simulation */}
        <div className="text-center border-b-2 border-dashed border-slate-300 dark:border-slate-700 pb-4 mb-4 space-y-1">
          <div className="text-xl font-black tracking-widest text-indigo-700 dark:text-indigo-400">
            로또 6/45
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            동행복권 행운 추천 슬립
          </p>
          <div className="text-[11px] text-slate-400 font-mono pt-1">
            발행일시: {new Date().toLocaleDateString('ko-KR')} {new Date().toLocaleTimeString('ko-KR')}
          </div>
        </div>

        {/* Games list */}
        <div className="space-y-3 py-2">
          {games.length === 0 ? (
            <p className="text-center text-slate-400 text-sm py-4">생성된 게임이 없습니다.</p>
          ) : (
            games.map((game) => (
              <div
                key={game.id}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-3 flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow">
                    {game.label}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    자동
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono font-bold text-sm md:text-base">
                  {game.numbers.map((n) => (
                    <span
                      key={n}
                      className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-900 dark:text-slate-100"
                    >
                      {n < 10 ? `0${n}` : n}
                    </span>
                  ))}
                  <span className="text-xs text-slate-400 font-sans">+</span>
                  <span className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 flex items-center justify-center">
                    {game.bonus < 10 ? `0${game.bonus}` : game.bonus}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Barcode Mock */}
        <div className="pt-6 border-t-2 border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
          <div className="h-12 bg-slate-900 dark:bg-slate-200 rounded-md flex items-center justify-center p-2 opacity-80">
            <div className="w-full h-full bg-[repeating-linear-gradient(90deg,#fff_0px,#fff_2px,#000_2px,#000_6px,#fff_6px,#fff_9px)] dark:bg-[repeating-linear-gradient(90deg,#000_0px,#000_2px,#fff_2px,#fff_6px,#000_6px,#000_9px)]"></div>
          </div>
          <p className="text-[10px] text-slate-400 font-mono tracking-widest">
            TR-98234-884920-771829-LUCKY
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 mt-6">
          <button
            onClick={handleCopy}
            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '복사 완료!' : '텍스트 복사'}</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>용지 인쇄</span>
          </button>
        </div>
      </div>
    </div>
  );
};
