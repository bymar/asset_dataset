import React, { useState } from 'react';
import { X, ShieldCheck, Download, AlertCircle, Lock, Check } from 'lucide-react';
import JSZip from 'jszip';
import { TERMS_OF_USE } from '../data/termsContent';
import { DATASET_METADATA } from '../data/datasetInfo';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadStarted: (filename: string) => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  onClose,
  onDownloadStarted,
}) => {
  const [agreed, setAgreed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async () => {
    if (!agreed) return;
    setIsProcessing(true);
  
    try {
      const driveUrl = 'https://drive.google.com/uc?export=download&id=1AQjuiz95jPpNkViY2losANcTOtj6ESTr';
      window.open(driveUrl, '_blank');
  
      onDownloadStarted('ASFYT_Dataset.zip');
      onClose();
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white max-w-xl w-full rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-modal relative my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Terms of Use & Dataset Download
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                ASFYT Full Dataset Archive (.zip)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Terms Box */}
        <div className="mt-4 space-y-4">
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Academic Non-Commercial License:</strong> This dataset is distributed exclusively for scientific research and educational purposes.
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-h-48 overflow-y-auto space-y-3 text-xs text-slate-600 leading-relaxed pr-2">
            <div>
              <strong className="text-slate-900 block font-semibold">1. Non-Commercial Academic Use</strong>
              <span>Provided strictly for research, teaching, and academic benchmarking. Commercial redistribution is prohibited.</span>
            </div>
            <div>
              <strong className="text-slate-900 block font-semibold">2. Intellectual Property & Audio Rights</strong>
              <span>Audio snippets remain the intellectual property of original rights holders. Redistribution of raw audio files outside academic fair use is not permitted.</span>
            </div>
            <div>
              <strong className="text-slate-900 block font-semibold">3. Mandatory Attribution</strong>
              <span>Any research utilizing the dataset should properly attribute the ASFYT dataset and documentation.</span>
            </div>
          </div>

          {/* Dataset Info Box */}
          <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-100 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-slate-900 font-mono">ASFYT_Dataset.zip</span>
              <span className="text-slate-500 block text-[11px]">Complete dataset with CSVs, Audio & Spectrograms (19,426 tracks)</span>
            </div>
            <span className="font-mono font-semibold text-purple-700 bg-white px-2 py-0.5 rounded border border-purple-200">
              Full Release
            </span>
          </div>

          {/* Checkbox (Critical Gating Requirement) */}
          <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-purple-300 transition-colors cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
            />
            <span className="text-xs text-slate-700 leading-snug">
              <strong>I have read and agree to the Terms of Use</strong> for downloading the ASFYT dataset (.zip archive) solely for academic research purposes.
            </span>
          </label>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-slate-400 flex items-center gap-1.5 order-2 sm:order-1">
            {!agreed ? (
              <>
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>Agreement checkbox required</span>
              </>
            ) : (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-medium">Download unlocked</span>
              </>
            )}
          </span>

          <div className="flex items-center gap-2 w-full sm:w-auto order-1 sm:order-2">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>

            <button
              onClick={handleDownload}
              disabled={!agreed || isProcessing}
              className={`w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                agreed && !isProcessing
                  ? 'bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white shadow-sm shadow-purple-600/20 cursor-pointer'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
              }`}
            >
              {isProcessing ? (
                <span>Generating .zip...</span>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download ASFYT_Dataset.zip</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
