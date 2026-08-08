import React from 'react';
import { Copy, Check, Edit3 } from 'lucide-react';

interface CodeViewProps {
  code: string;
  onChangeCode: (newCode: string) => void;
  onCopy: () => void;
  copied: boolean;
}

export const CodeView: React.FC<CodeViewProps> = ({
  code,
  onChangeCode,
  onCopy,
  copied,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full min-h-[500px]">
      <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-mono text-slate-400 ml-2">index.html</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500 flex items-center gap-1">
            <Edit3 className="w-3 h-3" /> Editable HTML Code
          </span>
          <button
            onClick={onCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="relative flex-1 p-0 bg-slate-950 font-mono text-xs text-slate-200">
        <textarea
          value={code}
          onChange={(e) => onChangeCode(e.target.value)}
          spellCheck={false}
          className="w-full h-full p-4 bg-transparent border-0 focus:outline-none text-slate-300 font-mono text-xs leading-relaxed resize-none selection:bg-indigo-600/40"
          style={{ minHeight: '450px' }}
        />
      </div>
    </div>
  );
};
