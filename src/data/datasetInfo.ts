export const DATASET_METADATA = {
  name: "A Song for Your Thoughts (ASFYT)",
  shortName: "ASFYT",
  tagline: "A Multimodal Music Emotion Recognition Dataset",
  totalTracks: "18,536",
  emotionsCount: 3,
  emotions: [
    { id: 1, name: "Happy", count: 7515, percentage: "40.5%", color: "emerald" },
    { id: 0, name: "Sad", count: 6090, percentage: "32.9%", color: "indigo" },
    { id: 2, name: "Energetic", count: 4931, percentage: "26.6%", color: "amber" }
  ],
  sources: "Music4All ∩ 278k Emotion Labeled Spotify Songs",
  description: "A multimodal music emotion dataset combining audio features (Spotify API & Librosa), song lyrics (NLP), and spectrogram representations (STFT, Mel-Spectrogram, MFCC, HPSS) mapped to three categorical emotion labels: Happy (7,515), Sad (6,090), and Energetic (4,931). Built from the intersection of Music4All and 278k Emotion Labeled Spotify Songs datasets, consisting of 18,536 curated music entries."
};
