import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DownloadCTA } from './components/DownloadCTA';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { Toast, ToastMessage } from './components/Toast';

export function App() {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error' | 'info', title: string, description?: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, type, title, description }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleOpenDownload = () => {
    setIsDownloadModalOpen(true);
  };

  const handleDownloadStarted = (filename: string) => {
    addToast(
      'success',
      'Download Started!',
      `Generating ${filename}. Please follow the academic non-commercial license guidelines.`
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-slate-800 font-sans selection:bg-purple-100 selection:text-purple-900">
      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={removeToast} />

      {/* Navigation */}
      <Navbar onOpenDownload={handleOpenDownload} />

      {/* Main Content Sections */}
      <main>
        <HeroSection onOpenDownload={handleOpenDownload} />
        <AboutSection />
        <DownloadCTA onOpenDownload={handleOpenDownload} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Gated Terms of Use & Download Modal */}
      <DownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        onDownloadStarted={handleDownloadStarted}
      />
    </div>
  );
}

export default App;
