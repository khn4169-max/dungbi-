import React from 'react';
import { TemplateConfig, TemplatePreset } from '../types';
import { LayoutTemplate, Palette, Moon, Sun, Monitor, RefreshCw, SlidersHorizontal } from 'lucide-react';

interface TemplateControlsProps {
  config: TemplateConfig;
  onChange: (newConfig: TemplateConfig) => void;
  onReset: () => void;
}

const COLOR_OPTIONS = [
  { label: 'Indigo', value: '#4f46e5' },
  { label: 'Blue', value: '#2563eb' },
  { label: 'Emerald', value: '#10b981' },
  { label: 'Rose', value: '#f43f5e' },
  { label: 'Amber', value: '#d97706' },
  { label: 'Violet', value: '#7c3aed' },
];

const PRESETS: { id: TemplatePreset; label: string; desc: string }[] = [
  { id: 'lotto', label: 'Lotto Generator', desc: 'Main lotto luck generator layout' },
  { id: 'landing', label: 'Landing Page', desc: 'Hero section, feature grid & footer' },
  { id: 'portfolio', label: 'Portfolio', desc: 'Personal bio & project cards' },
  { id: 'blog', label: 'Blog Layout', desc: 'Clean article list & typography' },
];

export const TemplateControls: React.FC<TemplateControlsProps> = ({
  config,
  onChange,
  onReset,
}) => {
  const updateConfig = (key: keyof TemplateConfig, value: any) => {
    onChange({ ...config, [key]: value });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-slate-200 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
          <h2 className="font-semibold text-sm text-slate-100">Template Customizer</h2>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors"
          title="Reset to default template settings"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Preset Selector */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-2 flex items-center gap-1.5">
          <LayoutTemplate className="w-3.5 h-3.5 text-indigo-400" />
          Template Preset
        </label>
        <div className="grid grid-cols-2 gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => updateConfig('preset', p.id)}
              className={`p-2.5 rounded-lg border text-left transition-all ${
                config.preset === p.id
                  ? 'bg-indigo-600/10 border-indigo-500/50 text-indigo-300'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-semibold">{p.label}</div>
              <div className="text-[10px] text-slate-400 truncate mt-0.5">{p.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Text Settings */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Site Title / Brand Name
          </label>
          <input
            type="text"
            value={config.title}
            onChange={(e) => updateConfig('title', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            placeholder="e.g. My Website"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Subtitle / Tagline
          </label>
          <textarea
            value={config.subtitle}
            onChange={(e) => updateConfig('subtitle', e.target.value)}
            rows={2}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 resize-none"
            placeholder="Main slogan or description text..."
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Call to Action (CTA) Button
          </label>
          <input
            type="text"
            value={config.ctaText}
            onChange={(e) => updateConfig('ctaText', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            placeholder="e.g. Get Started Now"
          />
        </div>
      </div>

      {/* Theme & Accent Color */}
      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-2 flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-indigo-400" />
            Accent Color
          </label>
          <div className="flex items-center gap-1.5 flex-wrap">
            {COLOR_OPTIONS.map((c) => (
              <button
                key={c.value}
                onClick={() => updateConfig('primaryColor', c.value)}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${
                  config.primaryColor === c.value
                    ? 'border-white scale-110 shadow'
                    : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: c.value }}
                title={c.label}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-2">
            Theme Mode
          </label>
          <div className="flex bg-slate-950 rounded-lg p-1 border border-slate-800">
            <button
              onClick={() => updateConfig('theme', 'light')}
              className={`flex-1 flex justify-center py-1 rounded text-xs transition-colors ${
                config.theme === 'light' ? 'bg-slate-800 text-amber-300' : 'text-slate-500 hover:text-slate-300'
              }`}
              title="Light Theme"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => updateConfig('theme', 'dark')}
              className={`flex-1 flex justify-center py-1 rounded text-xs transition-colors ${
                config.theme === 'dark' ? 'bg-slate-800 text-indigo-400' : 'text-slate-500 hover:text-slate-300'
              }`}
              title="Dark Theme"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Toggles */}
      <div className="pt-2 border-t border-slate-800 space-y-2">
        <label className="block text-xs font-medium text-slate-400 mb-1">
          Included Sections
        </label>
        <div className="flex flex-wrap gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.showHero}
              onChange={(e) => updateConfig('showHero', e.target.checked)}
              className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
            />
            Hero Banner
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.showFeatures}
              onChange={(e) => updateConfig('showFeatures', e.target.checked)}
              className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
            />
            Feature Grid
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.showFooter}
              onChange={(e) => updateConfig('showFooter', e.target.checked)}
              className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
            />
            Footer
          </label>
        </div>
      </div>
    </div>
  );
};
