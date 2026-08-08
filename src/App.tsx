import React, { useState, useEffect } from 'react';
import { TemplateConfig } from './types';
import { generateHtmlTemplate } from './data/defaultTemplate';
import { Header } from './components/Header';
import { TemplateControls } from './components/TemplateControls';
import { AiGeneratorCard } from './components/AiGeneratorCard';
import { CodeView } from './components/CodeView';
import { PreviewView } from './components/PreviewView';
import { TerminalView } from './components/TerminalView';
import { Sparkles, SlidersHorizontal, Wand2, CheckCircle2 } from 'lucide-react';

const DEFAULT_CONFIG: TemplateConfig = {
  title: 'My Clean Website',
  subtitle: 'A simple, fast, and responsive HTML template layout crafted for modern web projects.',
  preset: 'landing',
  primaryColor: '#4f46e5',
  theme: 'light',
  showHero: true,
  showFeatures: true,
  showFooter: true,
  ctaText: 'Explore Features',
};

export default function App() {
  const [config, setConfig] = useState<TemplateConfig>(DEFAULT_CONFIG);
  const [code, setCode] = useState<string>('');
  const [isManualEdit, setIsManualEdit] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'preview' | 'code' | 'split' | 'terminal'>('terminal');
  const [activeTab, setActiveTab] = useState<'customizer' | 'ai'>('customizer');
  const [copied, setCopied] = useState<boolean>(false);

  // Generate HTML code when config changes (unless manual edit overrides)
  useEffect(() => {
    if (!isManualEdit) {
      const generated = generateHtmlTemplate(config);
      setCode(generated);
    }
  }, [config, isManualEdit]);

  const handleConfigChange = (newConfig: TemplateConfig) => {
    setIsManualEdit(false);
    setConfig(newConfig);
  };

  const handleManualCodeChange = (newCode: string) => {
    setIsManualEdit(true);
    setCode(newCode);
  };

  const handleAiCodeGenerated = (newCode: string) => {
    setIsManualEdit(true);
    setCode(newCode);
  };

  const handleReset = () => {
    setIsManualEdit(false);
    setConfig(DEFAULT_CONFIG);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${config.title.toLowerCase().replace(/\s+/g, '-') || 'index'}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header Navigation */}
      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        onCopy={handleCopy}
        copied={copied}
        onDownload={handleDownload}
      />

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Customizer & AI Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          {/* Sidebar Mode Tabs */}
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('customizer')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'customizer'
                  ? 'bg-slate-800 text-indigo-400 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Presets & Theme</span>
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'ai'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Gemini AI</span>
            </button>
          </div>

          {activeTab === 'customizer' ? (
            <TemplateControls
              config={config}
              onChange={handleConfigChange}
              onReset={handleReset}
            />
          ) : (
            <AiGeneratorCard
              currentCode={code}
              onCodeGenerated={handleAiCodeGenerated}
            />
          )}

          {/* Quick Info Banner */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 text-xs text-slate-400 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Simple HTML Template Workspace</span>
            </div>
            <p className="leading-relaxed">
              This workspace provides clean, valid HTML5 & CSS boilerplate. Customize parameters, generate layouts with Gemini AI, or directly modify the code.
            </p>
            <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> W3C Valid HTML
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Standalone CSS
              </span>
            </div>
          </div>
        </div>

        {/* Right Viewport (Preview / Code / Split) */}
        <div className="lg:col-span-8 flex flex-col min-h-[550px]">
          {viewMode === 'preview' && (
            <div className="h-full">
              <PreviewView code={code} />
            </div>
          )}

          {viewMode === 'code' && (
            <div className="h-full">
              <CodeView
                code={code}
                onChangeCode={handleManualCodeChange}
                onCopy={handleCopy}
                copied={copied}
              />
            </div>
          )}

          {viewMode === 'split' && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 h-full">
              <CodeView
                code={code}
                onChangeCode={handleManualCodeChange}
                onCopy={handleCopy}
                copied={copied}
              />
              <PreviewView code={code} />
            </div>
          )}

          {viewMode === 'terminal' && (
            <div className="h-full">
              <TerminalView />
            </div>
          )}
        </div>
      </main>

      {/* Footer Status Bar */}
      <footer className="border-t border-slate-900 bg-slate-950 py-3 px-4 text-center text-xs text-slate-500">
        HTML Workspace • Clean Template Starter • Server-side Gemini AI Integration
      </footer>
    </div>
  );
}
