import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  ArrowRight, 
  Download, 
  Eye,
  FileText,
  Sparkles, 
  CheckCircle2, 
  Code, 
  Code2,
  Cpu, 
  Award, 
  Github, 
  Linkedin, 
  Mail, 
  Camera,
  UploadCloud,
  Lock,
  Network,
  Palette,
  Database,
  Server,
  ShieldCheck,
  BarChart3,
  Video
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';
import { downloadPdfResume } from '../utils/generatePdf';

interface HeroProps {
  darkMode: boolean;
  profilePhoto?: string;
  isPermanentLocked?: boolean;
  onPermanentUpload?: (photoDataUrl: string) => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  onOpenDigitalCv?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  darkMode,
  profilePhoto,
  isPermanentLocked = true,
  onPermanentUpload,
  onOpenTerminal,
  onOpenResume,
  onOpenDigitalCv,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.typingRoles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const scrollToProjects = () => {
    soundEffects.playClick();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      soundEffects.playSuccess();
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result && onPermanentUpload) {
          onPermanentUpload(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] pt-24 sm:pt-28 lg:pt-20 pb-12 sm:pb-16 flex items-center justify-center overflow-hidden w-full max-w-full">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden max-w-full">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[600px] h-[90vw] max-h-[600px] bg-gradient-to-tr from-indigo-500/15 via-cyan-500/10 to-blue-600/10 rounded-full blur-3xl opacity-70 dark:opacity-50" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-2xl" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-2xl" />

        {/* Subtle grid lines background */}
        <div
          className={`absolute inset-0 opacity-[0.03] dark:opacity-[0.07] ${
            darkMode ? 'bg-[radial-gradient(#38bdf8_1px,transparent_1px)]' : 'bg-[radial-gradient(#0284c7_1px,transparent_1px)]'
          } [background-size:24px_24px]`}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Hero Details */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill - Row Wise & Attractive */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`inline-flex flex-wrap items-center gap-2 p-2 sm:p-2.5 sm:pr-4 rounded-2xl text-xs border shadow-md backdrop-blur-md transition-all ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-700/80 text-slate-100 shadow-black/30'
                  : 'bg-white/95 border-slate-300 text-slate-900 shadow-slate-200/80'
              }`}
            >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold text-xs font-mono shrink-0 border border-emerald-500/30">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="tracking-wide uppercase">OPEN FOR ROLES:</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { 
                    name: 'Software Development', 
                    icon: Code2, 
                    dark: 'text-indigo-300 bg-indigo-500/15 border-indigo-500/30 hover:border-indigo-400', 
                    light: 'text-indigo-950 bg-indigo-100/90 border-indigo-300 hover:border-indigo-500 font-semibold' 
                  },
                  { 
                    name: 'Networking', 
                    icon: Network, 
                    dark: 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30 hover:border-cyan-400', 
                    light: 'text-cyan-950 bg-cyan-100/90 border-cyan-300 hover:border-cyan-500 font-semibold' 
                  },
                  { 
                    name: 'Graphic Design', 
                    icon: Palette, 
                    dark: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-500/30 hover:border-fuchsia-400', 
                    light: 'text-fuchsia-950 bg-fuchsia-100/90 border-fuchsia-300 hover:border-fuchsia-500 font-semibold' 
                  },
                  { 
                    name: 'Database administration', 
                    icon: Database, 
                    dark: 'text-amber-300 bg-amber-500/15 border-amber-500/30 hover:border-amber-400', 
                    light: 'text-amber-950 bg-amber-100/90 border-amber-300 hover:border-amber-500 font-semibold' 
                  },
                  { 
                    name: 'System Administration', 
                    icon: Server, 
                    dark: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30 hover:border-emerald-400', 
                    light: 'text-emerald-950 bg-emerald-100/90 border-emerald-300 hover:border-emerald-500 font-semibold' 
                  },
                  { 
                    name: 'Cyber Security', 
                    icon: ShieldCheck, 
                    dark: 'text-rose-300 bg-rose-500/15 border-rose-500/30 hover:border-rose-400', 
                    light: 'text-rose-950 bg-rose-100/90 border-rose-300 hover:border-rose-500 font-semibold' 
                  },
                  { 
                    name: 'Data Analysis', 
                    icon: BarChart3, 
                    dark: 'text-sky-300 bg-sky-500/15 border-sky-500/30 hover:border-sky-400', 
                    light: 'text-sky-950 bg-sky-100/90 border-sky-300 hover:border-sky-500 font-semibold' 
                  },
                  { 
                    name: 'Video Editing', 
                    icon: Video, 
                    dark: 'text-violet-300 bg-violet-500/15 border-violet-500/30 hover:border-violet-400', 
                    light: 'text-violet-950 bg-violet-100/90 border-violet-300 hover:border-violet-500 font-semibold' 
                  }
                ].map((tag) => {
                  const TagIcon = tag.icon;
                  return (
                    <span
                      key={tag.name}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-mono border transition-all shadow-2xs ${
                        darkMode ? tag.dark : tag.light
                      }`}
                    >
                      <TagIcon className="w-3.5 h-3.5 shrink-0 opacity-90" />
                      <span>{tag.name}</span>
                    </span>
                  );
                })}
              </div>
            </motion.div>

            {/* Greeting & Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h2 className="text-sm sm:text-base font-mono font-medium text-indigo-600 dark:text-cyan-400 tracking-wide uppercase">
                Hello World, I'm {PERSONAL_INFO.name}
              </h2>
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Computer Science <br />
                <span className="bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  Graduate & Developer
                </span>
              </h1>
            </motion.div>

            {/* Dynamic Role Rotator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="h-8 flex items-center justify-center lg:justify-start overflow-hidden"
            >
              <div className="text-base sm:text-lg font-mono font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <span className="text-cyan-500">&gt;</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="text-indigo-600 dark:text-cyan-300 inline-block"
                  >
                    {PERSONAL_INFO.typingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="animate-pulse text-indigo-500">|</span>
              </div>
            </motion.div>

            {/* Bio summary */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Hero Quick CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToProjects}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  soundEffects.playTerminalBeep();
                  onOpenTerminal();
                }}
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 font-mono text-sm border border-slate-700/80 shadow-md flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>Interactive CLI</span>
              </motion.button>

              {/* Download CV (Craft-CV Orb) & Preview */}
              <div className="inline-flex rounded-xl shadow-sm">
                <button
                  onClick={() => {
                    soundEffects.playSuccess();
                    downloadPdfResume('orb');
                  }}
                  className={`px-4 sm:px-5 py-3 rounded-l-xl text-sm font-semibold flex items-center gap-2 transition-all border border-r-0 cursor-pointer ${
                    darkMode
                      ? 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-700 hover:text-white'
                      : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 shadow-sm'
                  }`}
                  title="Download Official CV PDF"
                >
                  <Download className="w-4 h-4 text-indigo-500" />
                  <span>Download CV</span>
                </button>
                <button
                  onClick={() => {
                    soundEffects.playClick();
                    onOpenResume();
                  }}
                  className={`px-3 py-3 rounded-r-xl text-sm transition-all border cursor-pointer ${
                    darkMode
                      ? 'bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-700'
                      : 'bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 border-slate-300 shadow-sm'
                  }`}
                  title="Preview CV / View Details"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Quick Social & Contact Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center lg:justify-start gap-4 pt-3 text-slate-500 dark:text-slate-400"
            >
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-slate-400">
                Connect:
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                title="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>

          </div>

          {/* Right Column: Profile Picture & Stats Cards */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              {/* Outer Glow Halo Ring */}
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-blue-600 opacity-60 blur-xl group-hover:opacity-80 transition duration-500 animate-pulse" />

              {/* Circular Profile Image Container */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-2 bg-gradient-to-b from-indigo-500 via-blue-600 to-cyan-400 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 relative group/photo">
                  <img
                    src={profilePhoto || PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover/photo:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/photo.jpg';
                    }}
                  />
                  
                  {/* Subtle inner circular shadow overlay */}
                  <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-black/10 pointer-events-none" />

                  {/* First-Time Upload Camera Hover Overlay (Active only before locking) */}
                  {!isPermanentLocked && onPermanentUpload && (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 rounded-full bg-slate-950/70 backdrop-blur-xs flex flex-col items-center justify-center opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200 cursor-pointer text-white p-4 text-center z-10"
                      title="Upload and save your permanent photo"
                    >
                      <div className="p-3 rounded-full bg-indigo-600/90 text-white mb-2 shadow-lg">
                        <Camera className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold font-mono">First-Time Setup</span>
                      <span className="text-[10px] text-cyan-300 font-mono">Click to set permanent photo</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Hidden file input for one-time permanent upload */}
              {!isPermanentLocked && onPermanentUpload && (
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/jpeg,image/png,image/webp,image/jpg"
                  className="hidden"
                />
              )}

              {/* Floating Badge 1: Top-Right of Photo: Full-Stack Developer */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { delay: 0.4, duration: 0.5 },
                  y: { delay: 0.4, duration: 4, repeat: Infinity, ease: 'easeInOut' }
                }}
                whileHover={{ scale: 1.05 }}
                className={`absolute -top-3 sm:-top-5 right-0 sm:-right-4 p-2 sm:p-2.5 lg:p-3 rounded-2xl shadow-xl border backdrop-blur-md flex items-center gap-2 sm:gap-2.5 z-20 max-w-[calc(100vw-2.5rem)] ${
                  darkMode ? 'bg-slate-900/95 border-slate-700/80 text-white' : 'bg-white/95 border-slate-200 text-slate-800'
                }`}
              >
                <div className="p-1.5 sm:p-2 lg:p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 dark:bg-cyan-500/10 dark:text-cyan-400 font-bold shrink-0">
                  <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                </div>
                <div>
                  <div className="text-[11px] sm:text-xs lg:text-sm font-bold font-mono">Full-Stack Developer</div>
                  <div className="text-[9px] sm:text-[10px] lg:text-xs text-indigo-500 dark:text-cyan-400 font-medium">Computer Scientist</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Downside of Photo: Bsc in CS / Great Distinction */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, 6, 0] }}
                transition={{
                  opacity: { delay: 0.5, duration: 0.5 },
                  y: { delay: 0.5, duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                }}
                whileHover={{ scale: 1.05 }}
                className={`absolute -bottom-3 sm:-bottom-5 left-0 sm:-left-4 p-2 sm:p-2.5 lg:p-3 rounded-2xl shadow-xl border backdrop-blur-md flex items-center gap-2 sm:gap-2.5 z-20 max-w-[calc(100vw-2.5rem)] ${
                  darkMode ? 'bg-slate-900/95 border-slate-700/80 text-white' : 'bg-white/95 border-slate-200 text-slate-800'
                }`}
              >
                <div className="p-1.5 sm:p-2 lg:p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 font-bold shrink-0">
                  <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                </div>
                <div>
                  <div className="text-[11px] sm:text-xs lg:text-sm font-bold font-mono">Bsc in CS</div>
                  <div className="text-[9px] sm:text-[10px] lg:text-xs text-emerald-500 font-semibold">Great Distinction</div>
                </div>
              </motion.div>
            </motion.div>

            {/* First-Time Permanent Upload Action (shown only before locked) */}
            {!isPermanentLocked && onPermanentUpload && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-6 flex flex-col items-center gap-1.5"
              >
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-lg hover:shadow-indigo-500/25 transition-all cursor-pointer hover:scale-105 active:scale-95"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Upload & Set Permanent Photo</span>
                </button>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-indigo-500" />
                  <span>First-time setup: stores & locks permanently</span>
                </span>
              </motion.div>
            )}

            {/* Quick Stat Pill Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mt-10"
            >
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + idx * 0.08 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className={`p-3 rounded-xl border text-center flex flex-col justify-center transition-colors ${
                    darkMode
                      ? 'bg-slate-900/50 border-slate-800/80 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10'
                      : 'bg-white border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md'
                  }`}
                >
                  <div className={`font-bold font-mono text-indigo-600 dark:text-cyan-400 leading-tight mb-1 ${
                    stat.value.length > 25 ? 'text-xs sm:text-sm' : stat.value.length > 15 ? 'text-sm sm:text-base' : 'text-lg'
                  }`}>
                    {stat.value}
                  </div>
                  <div className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};
