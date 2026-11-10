import React, { useState, useEffect } from 'react';
import { ArrowUp, Terminal, Heart, Code2, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';

interface FooterProps {
  darkMode: boolean;
  profilePhoto?: string;
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, profilePhoto, onOpenTerminal }) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { timeZoneName: 'short' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    soundEffects.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`py-12 border-t w-full max-w-full overflow-hidden ${
      darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left: Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-indigo-500/30 shadow-sm bg-slate-900 shrink-0">
              <img
                src={profilePhoto || PERSONAL_INFO.profileImage}
                alt={PERSONAL_INFO.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div>
              <div className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {PERSONAL_INFO.name}
              </div>
              <div className="text-xs font-mono text-slate-500">
                © {new Date().getFullYear()} • Computer Science
              </div>
            </div>
          </div>

          {/* Middle: Live Clock & CLI quick button */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Globe className="w-3.5 h-3.5 text-indigo-500" />
              <span>{time}</span>
            </div>

            <button
              onClick={() => {
                soundEffects.playTerminalBeep();
                onOpenTerminal();
              }}
              className="px-2.5 py-1 rounded bg-slate-900 text-emerald-400 border border-slate-800 hover:border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <Terminal className="w-3 h-3" />
              <span>CLI</span>
            </button>
          </div>

          {/* Right: Scroll to top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>
      </div>
    </footer>
  );
};
