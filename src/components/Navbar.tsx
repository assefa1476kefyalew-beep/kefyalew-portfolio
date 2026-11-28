import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Terminal, Moon, Sun, Volume2, VolumeX, Menu, X, FileText, Code2, User, FolderGit2, Mail, GraduationCap, ChevronRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  audioEnabled: boolean;
  setAudioEnabled: (val: boolean) => void;
  profilePhoto?: string;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  onOpenDigitalCv?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  audioEnabled,
  setAudioEnabled,
  profilePhoto,
  onOpenTerminal,
  onOpenResume,
  onOpenDigitalCv
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ['hero', 'about', 'skills', 'projects', 'visualizer', 'experience', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'About', subtitle: 'Bio & Education', icon: User },
    { id: 'skills', label: 'Skills', subtitle: 'Tech Stack', icon: Code2 },
    { id: 'projects', label: 'Projects', subtitle: 'Work Catalog', icon: FolderGit2 },
    { id: 'visualizer', label: 'Algo Lab', subtitle: 'Code Engine', icon: Terminal },
    { id: 'experience', label: 'Journey', subtitle: 'Career Path', icon: GraduationCap },
    { id: 'contact', label: 'Contact', subtitle: 'Get In Touch', icon: Mail },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    soundEffects.playClick();
    setMobileMenuOpen(false);

    try {
      window.history.pushState(null, '', `#${id}`);
    } catch {
      // Ignore if pushState fails in restricted sandbox
    }

    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const navHeight = 80;
        const top = element.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: 'smooth'
        });
      }
    }, 80);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20'
            : 'bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 origin-left z-50"
        style={{ scaleX }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Brand Name */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex items-center gap-3 group text-left focus:outline-none cursor-pointer"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 p-[2px] shadow-md group-hover:scale-105 transition-transform duration-200 overflow-hidden">
              <img
                src={profilePhoto || PERSONAL_INFO.profileImage}
                alt={PERSONAL_INFO.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center rounded-[9px]"
              />
            </div>
            <div>
              <span className={`block font-bold text-base tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {PERSONAL_INFO.name}
              </span>
              <span className="block text-xs font-mono text-cyan-500 dark:text-cyan-400 font-medium">
                Bsc. CS Graduate
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/70 dark:bg-slate-900/60 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold'
                      : darkMode
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-indigo-600 shadow-sm -z-10"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Action Buttons & Controls */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Terminal Quick Button */}
            <button
              onClick={() => {
                soundEffects.playTerminalBeep();
                onOpenTerminal();
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 text-emerald-400 hover:bg-slate-800 border border-slate-700/80 shadow-sm transition-all hover:scale-105 cursor-pointer"
              title="Launch Interactive Terminal (Ctrl+K)"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>CLI</span>
              <span className="px-1 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400">Ctrl+K</span>
            </button>

            {/* Resume Link */}
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                soundEffects.playClick();
                onOpenResume();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 transition-all hover:scale-105 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                const next = !audioEnabled;
                setAudioEnabled(next);
                soundEffects.setEnabled(next);
                soundEffects.playToggle();
              }}
              className={`p-2 rounded-lg text-xs transition-colors ${
                audioEnabled
                  ? 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
              }`}
              title={audioEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => {
                soundEffects.playToggle();
                setDarkMode(!darkMode);
              }}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
          </div>

          {/* Mobile controls & toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => {
                soundEffects.playTerminalBeep();
                onOpenTerminal();
              }}
              className="p-2 rounded-lg bg-slate-900 text-emerald-400 border border-slate-700"
              title="CLI"
            >
              <Terminal className="w-4 h-4" />
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-b shadow-xl ${
              darkMode ? 'bg-slate-950/95 border-slate-800 text-white backdrop-blur-xl' : 'bg-white/95 border-slate-200 text-slate-900 backdrop-blur-xl'
            } px-4 py-4 space-y-2 max-h-[calc(100dvh-4.5rem)] overflow-y-auto`}
          >
            {/* Nav Links: Two Columns */}
            <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between p-2.5 sm:p-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                        : darkMode
                        ? 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                        : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : darkMode ? 'text-cyan-400' : 'text-indigo-600'}`} />
                      <span className="truncate text-xs sm:text-sm">{item.label}</span>
                    </div>

                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shrink-0" title="Active Section" />
                    )}
                  </a>
                );
              })}

              {/* View Resume Link - Spanning 2 Columns */}
              <a
                href="#resume"
                onClick={(e) => {
                  e.preventDefault();
                  soundEffects.playClick();
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className={`col-span-2 flex items-center justify-between p-3 rounded-xl text-sm font-medium transition-all cursor-pointer mt-1 ${
                  darkMode
                    ? 'bg-gradient-to-r from-indigo-950/80 to-slate-900 border border-indigo-500/30 text-indigo-300 hover:border-indigo-400'
                    : 'bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 text-indigo-700 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg ${
                    darkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-xs sm:text-sm block leading-tight">View Resume</span>
                    <span className="text-[10px] font-mono text-slate-400 block">PDF & Full Credentials</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold ${
                    darkMode ? 'bg-indigo-500/20 text-indigo-300' : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    CV
                  </span>
                  <ChevronRight className="w-4 h-4 text-indigo-400" />
                </div>
              </a>
            </nav>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-slate-400">Audio Feedback:</span>
              <button
                onClick={() => {
                  const next = !audioEnabled;
                  setAudioEnabled(next);
                  soundEffects.setEnabled(next);
                  soundEffects.playToggle();
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                  audioEnabled
                    ? 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                }`}
              >
                {audioEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Sound ON</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Muted</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


    </header>
  );
};
