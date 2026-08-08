import React, { useState, useEffect } from 'react';
import { Code2, Eye, Split, Copy, Download, Check, Terminal as TerminalIcon, Sparkles, LogOut, User, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  viewMode: 'preview' | 'code' | 'split' | 'terminal';
  setViewMode: (mode: 'preview' | 'code' | 'split' | 'terminal') => void;
  onCopy: () => void;
  copied: boolean;
  onDownload: () => void;
}

interface UserProfile {
  id: string;
  name: string;
  email: string;
  picture?: string;
}

export const Header: React.FC<HeaderProps> = ({
  viewMode,
  setViewMode,
  onCopy,
  copied,
  onDownload,
}) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [geminiConnected, setGeminiConnected] = useState<boolean>(true);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);
  const [showUserMenu, setShowUserMenu] = useState<boolean>(false);

  const fetchAuthStatus = async () => {
    try {
      setLoadingAuth(true);
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      setUser(data.user);
      setGeminiConnected(data.geminiConnected ?? true);
    } catch (err) {
      console.error('Failed to fetch auth status', err);
    } finally {
      setLoadingAuth(false);
    }
  };

  useEffect(() => {
    fetchAuthStatus();

    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === 'OAUTH_SUCCESS') {
        fetchAuthStatus();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleGoogleLogin = () => {
    const width = 500;
    const height = 600;
    const left = window.screenX + (window.innerWidth - width) / 2;
    const top = window.screenY + (window.innerHeight - height) / 2;

    window.open(
      '/api/auth/google',
      'GoogleLogin',
      `width=${width},height=${height},left=${left},top=${top}`
    );
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setShowUserMenu(false);
    } catch (err) {
      console.error('Logout error', err);
    }
  };

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 px-4 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left Brand Title */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600/20 border border-indigo-500/30 rounded-lg text-indigo-400">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-semibold text-base text-slate-100 flex items-center gap-2">
                HTML Template Workspace
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-indigo-300 font-normal border border-slate-700">
                  HTML5 / CSS
                </span>
              </h1>
              <p className="text-xs text-slate-400">Simple, responsive web layout generator</p>
            </div>
          </div>

          {/* Gemini Status Indicator */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px]">
            <Sparkles className={`w-3 h-3 ${geminiConnected ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
            <span className="text-slate-300 font-medium">Gemini 3.6 Flash</span>
            <span className={`w-1.5 h-1.5 rounded-full ${geminiConnected ? 'bg-emerald-400' : 'bg-slate-600'}`} />
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setViewMode('preview')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
              viewMode === 'preview'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
          <button
            onClick={() => setViewMode('split')}
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
              viewMode === 'split'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Split className="w-3.5 h-3.5" />
            <span>Split</span>
          </button>
          <button
            onClick={() => setViewMode('code')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
              viewMode === 'code'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code</span>
          </button>
          <button
            onClick={() => setViewMode('terminal')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
              viewMode === 'terminal'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Terminal</span>
          </button>
        </div>

        {/* User Auth & Download Actions */}
        <div className="flex items-center gap-2">
          {/* Google Account Authentication */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 bg-slate-950 hover:bg-slate-800 border border-slate-700/80 px-2.5 py-1 rounded-lg text-xs transition-all"
              >
                {user.picture ? (
                  <img src={user.picture} alt={user.name} className="w-5 h-5 rounded-full" />
                ) : (
                  <User className="w-4 h-4 text-indigo-400" />
                )}
                <span className="font-medium text-slate-200 max-w-[120px] truncate">{user.name}</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-3 z-50 text-xs space-y-2">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                    {user.picture && (
                      <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full border border-slate-700" />
                    )}
                    <div className="overflow-hidden">
                      <div className="font-semibold text-slate-100 truncate">{user.name}</div>
                      <div className="text-[11px] text-slate-400 truncate">{user.email}</div>
                    </div>
                  </div>
                  <div className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded p-1.5 flex items-center gap-1 font-medium">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Google Account Linked</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-medium transition-colors border border-rose-500/20"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout Account</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={handleGoogleLogin}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 transition-all shadow-sm"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z" />
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z" />
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z" />
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z" />
              </svg>
              <span>Google Account Link</span>
            </button>
          )}

          <button
            onClick={onCopy}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md text-xs font-medium text-slate-200 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
          <button
            onClick={onDownload}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-xs font-medium transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>.html</span>
          </button>
        </div>
      </div>
    </header>
  );
};

