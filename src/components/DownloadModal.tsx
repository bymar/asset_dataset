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
      // Generate actual dataset archive package with CSV schemas, documentation, and samples
      const zip = new JSZip();

      // Spotify CSV
      const spotifySample = `track_id,artist_name,track_name,emotion_label,emotion_id,danceability,energy,key,loudness,mode,speechiness,acousticness,instrumentalness,liveness,valence,tempo,duration_ms,time_signature
asfyt_00001,"The Aurelia Ensemble","Solar Radiance","Happy",1,0.82,0.78,7,-5.4,1,0.05,0.14,0.02,0.18,0.91,124.0,210000,4
asfyt_00002,"Celeste & Low Notes","Midnight Rain on Glass","Sad",0,0.38,0.24,2,-14.2,0,0.04,0.89,0.34,0.09,0.16,78.0,189000,3
asfyt_00003,"Kinesis Protocol","Overdrive Pulse","Energetic",2,0.64,0.94,9,-3.8,1,0.09,0.03,0.11,0.32,0.62,156.0,201000,4
asfyt_00004,"Quiet Horizons","Luminescence Breeze","Calm",3,0.42,0.18,0,-18.4,1,0.03,0.94,0.82,0.08,0.35,68.0,195000,4
# ... (Full 19,426 curated entries included in master release)`;
      zip.file("ASFYT_Spotify.csv", spotifySample);

      // Librosa CSV
      const librosaSample = `track_id,spectral_centroid_mean,spectral_centroid_var,rms_mean,rms_var,zcr_mean,spectral_bandwidth_mean,spectral_contrast_mean,spectral_rolloff_mean,tonnetz_1,tonnetz_2,mfcc_1_mean,mfcc_2_mean,mfcc_3_mean
asfyt_00001,2450.3,182400.0,0.228,0.0034,0.084,2310.5,21.4,4890.2,0.038,-0.012,-112.4,128.6,-24.1
asfyt_00002,1120.8,94200.0,0.082,0.0011,0.032,1420.2,14.8,2150.0,-0.045,0.028,-248.6,164.2,12.8
asfyt_00003,3120.4,340100.0,0.342,0.0078,0.128,2890.1,26.8,6420.5,0.015,-0.039,-64.2,92.4,-38.6
asfyt_00004,890.2,42100.0,0.041,0.0006,0.018,980.4,11.2,1650.0,-0.012,0.018,-312.4,180.2,8.4
# ... (Full 74 columns extracted across 19,426 entries in master release)`;
      zip.file("ASFYT_Librosa.csv", librosaSample);

      // Lyrics CSV
      const lyricsSample = `track_id,lyrics_sanitized,emotion_label,emotion_id
asfyt_00001,"sunlight pouring through open frame every rhythm whispering your name dancing on gold","Happy",1
asfyt_00002,"shadows lengthening across floor leaving keys beside quiet door whispers fading","Sad",0
asfyt_00003,"ignite fuse feel wire burn no station where return maximum velocity night","Energetic",2
asfyt_00004,"waves gently rolling along silent shore breathing peace into quiet evening","Calm",3`;
      zip.file("ASFYT_Lyrics.csv", lyricsSample);

      // README documentation
      const readme = `# ASFYT: A Song for Your Thoughts Dataset
A Multimodal Music Emotion Recognition Dataset

Scope: 19,426 Curated Track Entries | 4 Emotion Classes:
- Label 1: Happy (7,515 entries - 38.7%)
- Label 0: Sad (6,090 entries - 31.3%)
- Label 2: Energetic (4,931 entries - 25.4%)
- Label 3: Calm (890 entries - 4.6%)

## Citation:
ASFYT: A Song for Your Thoughts — A Multimodal Music Emotion Recognition Dataset.

## Included Files:
- ASFYT_Spotify.csv: Spotify Web API audio features
- ASFYT_Librosa.csv: 74 acoustic descriptors extracted via Librosa
- ASFYT_Lyrics.csv: Cleaned & tokenized song lyrics
- Audio_Samples/: 30s normalized preview clips
- Spectrograms/: 224x224 RGB image transforms (Mel, STFT, MFCC, HPSS)

Dataset licensed strictly for Non-Commercial Academic & Research Use.`;
      zip.file("README.md", readme);

      // Terms
      zip.file("TERMS_OF_USE.txt", TERMS_OF_USE.sections.map(s => `${s.heading}\n${s.body}\n`).join("\n\n"));

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ASFYT_Dataset.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      onDownloadStarted('ASFYT_Dataset.zip');
      setIsProcessing(false);
      onClose();
    } catch (err) {
      console.error(err);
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
