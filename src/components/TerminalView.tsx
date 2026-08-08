import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Copy, Trash2, Check, CornerDownLeft, Play, Sparkles } from 'lucide-react';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  text: string;
}

const QUICK_COMMANDS = [
  'npm install -g @anthropic-ai/claude-code',
  'claude --version',
  'claude --help',
  'codex login --device-auth',
  'codex --help',
  'gemini --version',
  'ls -la',
];

export const TerminalView: React.FC = () => {
  const [history, setHistory] = useState<TerminalLine[]>([
    { id: '1', type: 'system', text: 'Welcome to AI Studio Interactive Terminal' },
    { id: '2', type: 'input', text: 'npm install -g @google/gemini-cli' },
    { id: '3', type: 'output', text: 'added 5 packages in 17s\n[OK] @google/gemini-cli installed globally' },
    { id: '4', type: 'input', text: 'gemini --version' },
    { id: '5', type: 'output', text: '0.54.4' },
  ]);
  const [inputCommand, setInputCommand] = useState('');
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([
    'npm install -g @google/gemini-cli',
    'gemini --version',
  ]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [copied, setCopied] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const runCommand = async (cmdToRun: string) => {
    const trimmed = cmdToRun.trim();
    if (!trimmed) return;

    // Add to input line history
    setHistory((prev) => [
      ...prev,
      { id: Date.now().toString(), type: 'input', text: trimmed },
    ]);
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setInputCommand('');
    setIsExecuting(true);

    if (trimmed === 'clear') {
      setHistory([]);
      setIsExecuting(false);
      return;
    }

    try {
      const res = await fetch('/api/terminal-exec', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: trimmed }),
      });

      const data = await res.json();

      if (data.stdout) {
        setHistory((prev) => [
          ...prev,
          { id: (Date.now() + 1).toString(), type: 'output', text: data.stdout.trim() },
        ]);
      }
      if (data.stderr) {
        setHistory((prev) => [
          ...prev,
          { id: (Date.now() + 2).toString(), type: 'error', text: data.stderr.trim() },
        ]);
      }
      if (!data.stdout && !data.stderr && data.exitCode === 0) {
        setHistory((prev) => [
          ...prev,
          { id: (Date.now() + 1).toString(), type: 'system', text: 'Command executed with code 0' },
        ]);
      }
    } catch (err: any) {
      setHistory((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), type: 'error', text: err?.message || 'Execution error' },
      ]);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(inputCommand);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInputCommand(commandHistory[commandHistory.length - 1 - nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputCommand(commandHistory[commandHistory.length - 1 - nextIdx] || '');
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputCommand('');
      }
    }
  };

  const handleCopy = () => {
    const fullText = history
      ? history
          .map((h) => (h.type === 'input' ? `$ ${h.text}` : h.text))
          .join('\n')
      : '';
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full min-h-[500px] font-mono text-xs">
      {/* Top Header */}
      <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-slate-200 text-xs">Terminal</span>
          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">
            bash / linux
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded border border-slate-700 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy Logs</span>
              </>
            )}
          </button>
          <button
            onClick={() => setHistory([])}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition-colors"
            title="Clear Terminal"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Action Chips */}
      <div className="bg-slate-900/50 px-4 py-2 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto text-[11px]">
        <span className="text-slate-500 font-sans text-[10px] shrink-0 font-medium">Quick Commands:</span>
        {QUICK_COMMANDS.map((cmd, i) => (
          <button
            key={i}
            onClick={() => runCommand(cmd)}
            disabled={isExecuting}
            className="shrink-0 bg-slate-900 hover:bg-slate-800 text-indigo-300 hover:text-indigo-200 border border-slate-700/80 px-2.5 py-1 rounded transition-colors flex items-center gap-1"
          >
            <Play className="w-2.5 h-2.5 text-indigo-400" />
            <span>{cmd}</span>
          </button>
        ))}
      </div>

      {/* Terminal Output Area */}
      <div
        className="flex-1 p-4 overflow-y-auto space-y-2 bg-slate-950 text-slate-300 cursor-text leading-relaxed"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item) => {
          if (item.type === 'input') {
            return (
              <div key={item.id} className="flex items-start gap-2 text-indigo-300 font-semibold">
                <span className="text-emerald-400 select-none">$</span>
                <span className="break-all">{item.text}</span>
              </div>
            );
          }
          if (item.type === 'error') {
            return (
              <div key={item.id} className="text-rose-400 whitespace-pre-wrap pl-4 border-l-2 border-rose-500/50">
                {item.text}
              </div>
            );
          }
          if (item.type === 'system') {
            return (
              <div key={item.id} className="text-slate-500 italic text-[11px]">
                # {item.text}
              </div>
            );
          }
          return (
            <div key={item.id} className="text-slate-300 whitespace-pre-wrap pl-4 border-l-2 border-slate-800">
              {item.text}
            </div>
          );
        })}

        {isExecuting && (
          <div className="flex items-center gap-2 text-amber-400 text-xs animate-pulse">
            <span>Executing...</span>
          </div>
        )}

        {/* Command Input Prompt */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-emerald-400 font-bold select-none">$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputCommand}
            onChange={(e) => setInputCommand(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isExecuting}
            placeholder="Type bash command (e.g. npm install -g @google/gemini-cli)..."
            className="flex-1 bg-transparent border-none outline-none text-slate-100 placeholder-slate-600 font-mono text-xs focus:ring-0"
            autoFocus
          />
          <button
            onClick={() => runCommand(inputCommand)}
            disabled={isExecuting || !inputCommand.trim()}
            className="text-slate-500 hover:text-slate-300 disabled:opacity-30"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div ref={bottomRef} />
      </div>
    </div>
  );
};
