import React from 'react';
import { Database, CheckCircle2, Layers, PieChart } from 'lucide-react';
import { DATASET_METADATA } from '../data/datasetInfo';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 border-t border-slate-200/80 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 mb-3">
            <Database className="w-3.5 h-3.5" />
            <span>Dataset Overview</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            About the ASFYT Dataset
          </h2>
          <p className="text-sm sm:text-base text-slate-500 mt-2">
            A standardized multimodal benchmark constructed from the intersection of large-scale music repositories.
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Description */}
          <div className="lg:col-span-7 space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              <strong>A Song for Your Thoughts (ASFYT)</strong> is a multimodal music emotion dataset designed to provide researchers with synchronized representations across audio acoustics, perceptual dimensions, lyrical semantics, and visual frequency patterns.
            </p>
            <p>
              The dataset comprises <strong>18,536 curated music entries</strong> mapped to three categorical emotion labels: 
              <span className="text-emerald-700 font-semibold"> Happy (7,515)</span>, 
              <span className="text-indigo-700 font-semibold"> Sad (6,090)</span>, and 
              <span className="text-amber-700 font-semibold"> Energetic (4,931)</span>.
            </p>
            
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 pt-2 font-mono">
              Synchronized Modality Features:
            </h4>
            
            <ul className="space-y-2 pt-1">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <span><strong>74 Librosa Acoustic Descriptors:</strong> Spectral centroid, RMS, ZCR, MFCCs, Tonnetz, and Chroma features.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <span><strong>Spotify API Audio Features:</strong> Valence, Energy, Danceability, Tempo, Acousticness, and more.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <span><strong>Preprocessed NLP Lyrics:</strong> Cleaned, tokenized text transcripts ready for language models.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <span><strong>2D Audio Spectrograms:</strong> 224×224 RGB image transforms (Mel, STFT, MFCC, HPSS) for Computer Vision models.</span>
              </li>
            </ul>
          </div>

          {/* Dataset Distribution & Provenance Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Emotion Class Distribution Breakdown */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-purple-600" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono">
                    Class Distribution (18,536 Tracks)
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="font-semibold text-emerald-950">Label 1: Happy</span>
                  </div>
                  <span className="font-mono font-bold text-emerald-700">7,515 tracks (40.5%)</span>
                </div>

                <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                    <span className="font-semibold text-indigo-950">Label 0: Sad</span>
                  </div>
                  <span className="font-mono font-bold text-indigo-700">6,090 tracks (32.9%)</span>
                </div>

                <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="font-semibold text-amber-950">Label 2: Energetic</span>
                  </div>
                  <span className="font-mono font-bold text-amber-700">4,931 tracks (26.6%)</span>
                </div>
              </div>
            </div>

            {/* Provenance Card */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed space-y-2">
              <div className="flex items-center gap-2 mb-1">
                <Layers className="w-3.5 h-3.5 text-purple-600" />
                <span className="font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">
                  Data Intersection
                </span>
              </div>
              <p>
                Created from the intersection of the <strong>Music4All</strong> repository (30s audio clips and acoustic metadata) and the <strong>278k Emotion Labeled Spotify Songs</strong> dataset (ground-truth emotion tags and Spotify Web API metrics).
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
