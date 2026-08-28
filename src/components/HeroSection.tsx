import React from 'react';
import { Download, ArrowDown } from 'lucide-react';
import { DATASET_METADATA } from '../data/datasetInfo';

interface HeroSectionProps {
  onOpenDownload: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDownload }) => {
  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-medium text-slate-700">
            <span className="w-2 h-2 rounded-full bg-purple-600" />
            <span>Multimodal Dataset • 18,536 Curated Tracks</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            A Song for Your <br />
            <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-800 bg-clip-text text-transparent">
              Thoughts (ASFYT)
            </span>
          </h1>

          <p className="text-lg sm:text-xl font-medium text-slate-600">
            A Multimodal Music Emotion Recognition Dataset
          </p>

          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Combining Librosa acoustic features, Spotify API psychacoustic metrics, preprocessed NLP lyrics, and 2D audio spectrograms mapped to categorical emotions across 18,536 curated music entries.
          </p>
        </div>

        {/* Metadata Badge Bar */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
          
          <div className="aesthetic-card p-4 text-center">
            <span className="block text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
              18,536
            </span>
            <span className="text-xs font-semibold text-slate-600 mt-1 block">
              Curated Tracks
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              Music4All ∩ Spotify 278k
            </span>
          </div>

          <div className="aesthetic-card p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" title="Happy (7,515)" />
              <span className="w-2 h-2 rounded-full bg-indigo-500" title="Sad (6,090)" />
              <span className="w-2 h-2 rounded-full bg-amber-500" title="Energetic (4,931)" />
            </div>
            <span className="text-xs font-semibold text-slate-600 block">
              3 Emotion Labels
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              Happy • Sad • Energetic
            </span>
          </div>

          <div className="aesthetic-card p-4 text-center">
            <span className="block text-2xl sm:text-3xl font-extrabold text-purple-600 font-mono">
              4-Way
            </span>
            <span className="text-xs font-semibold text-slate-600 mt-1 block">
              Modalities
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              Acoustic + Text + Vision
            </span>
          </div>

          <div className="aesthetic-card p-4 text-center">
            <span className="block text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
              Full ZIP
            </span>
            <span className="text-xs font-semibold text-slate-600 mt-1 block">
              Dataset Package
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              CSVs + Spectrograms + Audio
            </span>
          </div>

        </div>

        {/* Primary Call to Action */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onOpenDownload}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-semibold text-sm shadow-md shadow-purple-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Dataset (.zip)</span>
          </button>

          <a
            href="#about"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm border border-slate-200 shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Dataset Info</span>
            <ArrowDown className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

      </div>
    </section>
  );
};
