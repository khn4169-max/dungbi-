import React, { useState } from 'react';
import { Sparkles, Loader2, Send, Wand2, Lightbulb } from 'lucide-react';

interface AiGeneratorCardProps {
  currentCode: string;
  onCodeGenerated: (newCode: string) => void;
}

const SAMPLE_PROMPTS = [
  'Modern dark mode SaaS pricing table with 3 plans',
  'Clean contact page with a form and contact details',
  'Minimalist newsletter signup hero banner',
  'Product landing page with testimonial grid',
];

export const AiGeneratorCard: React.FC<AiGeneratorCardProps> = ({
  currentCode,
  onCodeGenerated,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (selectedPrompt?: string) => {
    const textToSubmit = selectedPrompt || prompt;
    if (!textToSubmit.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-html', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: textToSubmit,
          currentCode: currentCode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate HTML template.');
      }

      if (data.html) {
        onCodeGenerated(data.html);
        setPrompt('');
      } else {
        throw new Error('No HTML output received from Gemini AI.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during AI generation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-slate-200 space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-indigo-500/10 rounded border border-indigo-500/20 text-indigo-400">
            <Wand2 className="w-4 h-4" />
          </div>
          <h2 className="font-semibold text-sm text-slate-100 flex items-center gap-1.5">
            Gemini AI HTML Generator
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
              gemini-3.6-flash
            </span>
          </h2>
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        Describe any layout or component you want, and Gemini AI will generate or enhance your custom HTML/CSS template instantly.
      </p>

      {/* Input Form */}
      <div className="space-y-2">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. Create a sleek dark mode pricing card with 3 tiers and monthly/annual toggles..."
            rows={3}
            disabled={loading}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 resize-none disabled:opacity-50"
          />
        </div>

        {error && (
          <div className="p-2 bg-rose-500/10 border border-rose-500/20 rounded text-[11px] text-rose-300">
            {error}
          </div>
        )}

        <button
          onClick={() => handleGenerate()}
          disabled={loading || !prompt.trim()}
          className="w-full py-2 px-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-200" />
              <span>Generating with Gemini...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>Generate HTML with Gemini</span>
            </>
          )}
        </button>
      </div>

      {/* Sample Ideas */}
      <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
        <div className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
          <Lightbulb className="w-3 h-3 text-amber-400" />
          <span>Quick Prompt Ideas:</span>
        </div>
        <div className="flex flex-col gap-1">
          {SAMPLE_PROMPTS.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => {
                setPrompt(sample);
                handleGenerate(sample);
              }}
              disabled={loading}
              className="text-left text-[11px] text-slate-400 hover:text-indigo-300 hover:bg-slate-950 p-1.5 rounded transition-colors truncate border border-transparent hover:border-slate-800"
            >
              • {sample}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
