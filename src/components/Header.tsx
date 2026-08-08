import React from 'react';
import { Sun, Moon, Sparkles, Download, Copy, Check, History, Share2, Ticket, Mail } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onCopyAll: () => void;
  copied: boolean;
  onDownloadHtml: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  onOpenTicketView: () => void;
  onOpenContact?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  onCopyAll,
  copied,
  onDownloadHtml,
  onOpenHistory,
  historyCount,
  onOpenTicketView,
  onOpenContact,
}) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Brand & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/20 transform hover:scale-105 transition-transform">
            7
          </div>
          <div>
            <h1 className="font-extrabold text-base md:text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
              로또6/45 행운 번호 추천기
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 font-semibold border border-amber-300 dark:border-amber-800">
                실시간 번호 추출
              </span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              고정수/제외수 조건 설정 · 통계 분석 · 다크 & 화이트 테마 지원
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Contact Inquiry Button */}
          {onOpenContact && (
            <button
              onClick={onOpenContact}
              className="p-2 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 text-xs font-semibold transition-all flex items-center gap-1.5"
              title="제휴 문의 보내기"
            >
              <Mail className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <span className="hidden md:inline">제휴 문의</span>
            </button>
          )}

          {/* History Drawer Trigger */}
          <button
            onClick={onOpenHistory}
            className="relative p-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all flex items-center gap-1.5"
            title="생성 기록 보기"
          >
            <History className="w-4 h-4 text-indigo-500" />
            <span className="hidden md:inline">저장 기록</span>
            {historyCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 bg-indigo-600 text-white text-[10px] font-bold rounded-full">
                {historyCount}
              </span>
            )}
          </button>

          {/* Ticket View Trigger */}
          <button
            onClick={onOpenTicketView}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all flex items-center gap-1.5"
            title="로또 용지 스타일"
          >
            <Ticket className="w-4 h-4 text-emerald-500" />
            <span className="hidden md:inline">용지 보기</span>
          </button>

          {/* Download Standalone HTML Site */}
          <button
            onClick={onDownloadHtml}
            className="p-2 rounded-xl border border-indigo-200 dark:border-indigo-900/50 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold transition-all flex items-center gap-1.5"
            title="단일 HTML 파일 다운로드 (Git 배포용)"
          >
            <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="hidden md:inline">HTML 저장</span>
          </button>

          {/* Dark / Light Mode Switcher */}
          <button
            onClick={onToggleTheme}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-amber-50 dark:bg-slate-800 text-amber-900 dark:text-slate-100 hover:bg-amber-100 dark:hover:bg-slate-700 text-xs font-bold transition-all shadow-sm active:scale-95"
            aria-label="테마 전환"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="text-amber-300">화이트 모드</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span className="text-slate-800">다크 모드</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
