import React from 'react';
import { Disc3, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left pb-6 border-b border-slate-100">
          
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center text-white">
              <Disc3 className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-bold text-sm text-slate-900 font-mono">ASFYT</span>
              <span className="text-xs text-slate-500 block">A Song for Your Thoughts Dataset</span>
            </div>
          </div>

          <div className="text-xs text-slate-500">
            <span>Multimodal Music Emotion Recognition Dataset</span>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>Non-commercial Academic Research License.</span>
          <button
            onClick={scrollToTop}
            className="text-slate-500 hover:text-purple-600 flex items-center gap-1 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

      </div>
    </footer>
  );
};
