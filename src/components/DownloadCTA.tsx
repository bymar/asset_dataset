import React from 'react';
import { Download, ShieldCheck } from 'lucide-react';

interface DownloadCTAProps {
  onOpenDownload: () => void;
}

export const DownloadCTA: React.FC<DownloadCTAProps> = ({ onOpenDownload }) => {
  return (
    <section className="py-16 sm:py-20 border-t border-slate-200/80 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white shadow-soft flex flex-col items-center justify-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-purple-300 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>Academic Research License</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight max-w-xl">
            Download the ASFYT Dataset (.zip)
          </h2>

          <p className="text-sm text-slate-300 max-w-md">
            Complete dataset archive containing all 18,446 curated tracks across acoustic features, Spotify API descriptors, NLP lyrics, and audio spectrograms.
          </p>

          <button
            onClick={onOpenDownload}
            className="mt-2 px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Dataset (.zip)</span>
          </button>
        </div>
      </div>
    </section>
  );
};
