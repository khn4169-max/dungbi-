import React from 'react';
import { LOTTO_STATS } from '../utils/lotto';
import { LottoBall } from './LottoBall';
import { BarChart2, ExternalLink, HelpCircle, Sparkles } from 'lucide-react';

export const StatsCard: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl text-indigo-600 dark:text-indigo-400">
            <BarChart2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              역대 로또 당첨 통계 정보
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              최다 출현 번호 및 조합 황금 비율
            </p>
          </div>
        </div>

        <a
          href="https://dhlottery.co.kr/gameResult.do?method=byWin"
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
        >
          <span>공식 당첨 조회</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Frequent numbers grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Most Frequent Top 10 */}
        <div className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1">
              🔥 역대 최다 출현 Top 10
            </span>
            <span className="text-[10px] text-amber-700 dark:text-amber-400">180회 이상</span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {LOTTO_STATS.topFrequent.map((num) => (
              <LottoBall key={num} number={num} size="sm" animate={false} />
            ))}
          </div>
        </div>

        {/* Golden Ratio stats */}
        <div className="bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/60 dark:border-indigo-900/40 rounded-xl p-3.5 space-y-2">
          <span className="text-xs font-bold text-indigo-900 dark:text-indigo-300 flex items-center gap-1">
            ✨ 로또 당첨 황금 비율 분석
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300 pt-1">
            <div className="bg-white/80 dark:bg-slate-800/80 p-2 rounded-lg border border-slate-200/60 dark:border-slate-700/60">
              <span className="text-[10px] text-slate-400 block">권장 합계 구간</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">
                {LOTTO_STATS.averageSumRange}
              </span>
            </div>
            <div className="bg-white/80 dark:bg-slate-800/80 p-2 rounded-lg border border-slate-200/60 dark:border-slate-700/60">
              <span className="text-[10px] text-slate-400 block">최다 홀짝 비율</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">
                {LOTTO_STATS.mostCommonOddEven}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
