import React, { useState } from 'react';
import { Smartphone, Tablet, Monitor, RotateCw } from 'lucide-react';

interface PreviewViewProps {
  code: string;
}

export const PreviewView: React.FC<PreviewViewProps> = ({ code }) => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [iframeKey, setIframeKey] = useState(0);

  const handleRefresh = () => {
    setIframeKey((prev) => prev + 1);
  };

  const getWidthClass = () => {
    switch (device) {
      case 'mobile':
        return 'max-w-[375px]';
      case 'tablet':
        return 'max-w-[768px]';
      default:
        return 'w-full';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full min-h-[500px]">
      {/* Top Preview Bar */}
      <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-md border border-slate-800">
          <button
            onClick={() => setDevice('desktop')}
            className={`p-1.5 rounded transition-colors ${
              device === 'desktop' ? 'bg-slate-800 text-indigo-400' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Desktop View"
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setDevice('tablet')}
            className={`p-1.5 rounded transition-colors ${
              device === 'tablet' ? 'bg-slate-800 text-indigo-400' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Tablet View"
          >
            <Tablet className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`p-1.5 rounded transition-colors ${
              device === 'mobile' ? 'bg-slate-800 text-indigo-400' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Mobile View"
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="text-xs text-slate-400 font-mono hidden sm:block">
          {device === 'desktop' ? 'Responsive 100%' : device === 'tablet' ? '768px' : '375px'}
        </div>

        <button
          onClick={handleRefresh}
          className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors border border-slate-800"
          title="Reload Preview"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Frame Container */}
      <div className="flex-1 bg-slate-950 p-4 flex justify-center items-center overflow-auto min-h-[450px]">
        <div className={`${getWidthClass()} h-full min-h-[450px] transition-all duration-300 rounded-lg overflow-hidden shadow-2xl bg-white border border-slate-800`}>
          <iframe
            key={iframeKey}
            title="HTML Preview"
            srcDoc={code}
            className="w-full h-full min-h-[450px] border-none"
            sandbox="allow-scripts"
          />
        </div>
      </div>
    </div>
  );
};
