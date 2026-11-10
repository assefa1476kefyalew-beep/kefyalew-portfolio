import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { AlgorithmVisualizer } from './components/AlgorithmVisualizer';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { TimelineSection } from './components/TimelineSection';
import { TerminalModal } from './components/TerminalModal';
import { ResumeModal } from './components/ResumeModal';
import { DigitalCvView } from './components/DigitalCvView';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Project } from './types';
import { soundEffects } from './utils/audio';
import { PERSONAL_INFO } from './data/portfolioData';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Digital CV View State (triggered by QR scan, ?view=cv, or explicit toggle)
  const [currentView, setCurrentView] = useState<'home' | 'cv'>(() => {
    if (typeof window !== 'undefined') {
      const search = window.location.search;
      const hash = window.location.hash;
      if (search.includes('view=cv') || search.includes('cv=1') || hash === '#cv') {
        return 'cv';
      }
    }
    return 'home';
  });

  // First-time permanent profile photo storage & state
  const [isPermanentLocked, setIsPermanentLocked] = useState<boolean>(() => {
    return localStorage.getItem('portfolio_permanent_photo_locked') === 'true';
  });

  const [profilePhoto, setProfilePhoto] = useState<string>(() => {
    const saved = localStorage.getItem('portfolio_permanent_photo');
    return saved || PERSONAL_INFO.profileImage;
  });

  const handlePermanentUpload = (photoDataUrl: string) => {
    setProfilePhoto(photoDataUrl);
    setIsPermanentLocked(true);
    try {
      localStorage.setItem('portfolio_permanent_photo', photoDataUrl);
      localStorage.setItem('portfolio_permanent_photo_locked', 'true');
    } catch (err) {
      console.warn('Storage limit reached, cached in session:', err);
    }
  };

  // Sync route / hash changes
  useEffect(() => {
    const checkHashAndQuery = () => {
      const search = window.location.search;
      const hash = window.location.hash;
      if (search.includes('view=cv') || search.includes('cv=1') || hash === '#cv') {
        setCurrentView('cv');
      }
    };
    window.addEventListener('popstate', checkHashAndQuery);
    return () => window.removeEventListener('popstate', checkHashAndQuery);
  }, []);

  const navigateToCv = () => {
    setCurrentView('cv');
    window.history.pushState(null, '', '?view=cv');
  };

  const navigateToHome = () => {
    setCurrentView('home');
    window.history.pushState(null, '', window.location.pathname);
  };

  // Global Ctrl+K / Cmd+K listener for CLI terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundEffects.playTerminalBeep();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (currentView === 'cv') {
    return (
      <DigitalCvView
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        profilePhoto={profilePhoto}
        onBackToPortfolio={navigateToHome}
      />
    );
  }

  return (
    <div className={`${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} min-h-screen w-full max-w-full overflow-x-hidden flex flex-col justify-between`}>
      {/* Navigation Header */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        audioEnabled={audioEnabled}
        setAudioEnabled={setAudioEnabled}
        profilePhoto={profilePhoto}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenDigitalCv={navigateToCv}
      />

      {/* Main Sections */}
      <main className="overflow-x-hidden w-full max-w-full flex-1">
        <Hero
          darkMode={darkMode}
          profilePhoto={profilePhoto}
          isPermanentLocked={isPermanentLocked}
          onPermanentUpload={handlePermanentUpload}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenDigitalCv={navigateToCv}
        />

        <AboutSection darkMode={darkMode} />

        <SkillsSection darkMode={darkMode} />

        <ProjectsSection
          darkMode={darkMode}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <AlgorithmVisualizer darkMode={darkMode} />

        <TimelineSection darkMode={darkMode} />

        <ContactSection darkMode={darkMode} />
      </main>

      {/* Footer */}
      <Footer
        darkMode={darkMode}
        profilePhoto={profilePhoto}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        darkMode={darkMode}
      />

      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        profilePhoto={profilePhoto}
        darkMode={darkMode}
        onOpenDigitalCv={() => {
          setResumeOpen(false);
          navigateToCv();
        }}
      />
    </div>
  );
}
