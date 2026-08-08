import React from 'react';
import { LottoHistoryItem } from '../types';
import { X, Trash2, Copy, Calendar, Check, Award } from 'lucide-react';
import { LottoBall } from './LottoBall';

interface HistoryDrawerProps {
  history: LottoHistoryItem[];
  onClose: () => void;
  onClearAll: () => void;
  onDeleteItem: (id: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  history,
  onClose,
  onClearAll,
  onDeleteItem,
}) => {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const handleCopyItem = (item: LottoHistoryItem) => {
    const text = item.games
      .map(
        (g) =>
          `[${g.label}] ${g.numbers.map((n) => (n < 10 ? '0' + n : n)).join(' ')} + ${
            g.bonus < 10 ? '0' + g.bonus : g.bonus
          }`
      )
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md h-full shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-500" />
            <h2 className="font-bold text-base">저장된 행운의 번호</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {history.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                🎲
              </div>
              <p className="text-sm font-medium text-slate-500">
                아직 저장된 로또 번호가 없습니다.
              </p>
              <p className="text-xs text-slate-400">
                추천된 번호를 [기록에 저장] 버튼으로 관리해보세요!
              </p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopyItem(item)}
                      className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors flex items-center gap-1 text-[11px]"
                      title="복사"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedId === item.id ? '복사됨' : '복사'}</span>
                    </button>
                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="p-1 rounded-md hover:bg-rose-100 dark:hover:bg-rose-950/60 text-rose-500 transition-colors"
                      title="삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {item.games.map((g) => (
                    <div
                      key={g.id}
                      className="flex items-center justify-between bg-white dark:bg-slate-900/60 p-2 rounded-xl border border-slate-200/60 dark:border-slate-700/50"
                    >
                      <span className="font-bold text-xs text-indigo-600 dark:text-indigo-400 w-5">
                        {g.label}
                      </span>
                      <div className="flex items-center gap-1">
                        {g.numbers.map((n) => (
                          <LottoBall key={n} number={n} size="sm" animate={false} />
                        ))}
                        <span className="text-xs text-slate-400 px-0.5">+</span>
                        <LottoBall number={g.bonus} size="sm" isBonus animate={false} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {history.length > 0 && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
            <button
              onClick={onClearAll}
              className="w-full py-2.5 px-4 rounded-xl border border-rose-200 dark:border-rose-950/60 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              <span>전체 기록 삭제하기</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
