import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Download, GraduationCap, Briefcase, Code2, Award, 
  Mail, MapPin, Phone, Calendar, ExternalLink, ShieldCheck, CheckCircle2, 
  FileText, Eye, QrCode, Sparkles, Copy, Check, Layers, FileCode, CheckCircle,
  Globe, Terminal, Cpu, Network
} from 'lucide-react';
import QRCode from 'qrcode';
import { PERSONAL_INFO, EDUCATION, EXPERIENCE, SKILL_CATEGORIES, SOFT_SKILLS, CERTIFICATES_LIST, PROJECTS } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';
import { 
  downloadPdfResume, 
  openPdfInNewTab, 
  generateJsonResume, 
  generateMarkdownResume, 
  generatePlainTextResume,
  ATTACHED_CV_PATH,
  ResumeTemplateType 
} from '../utils/generatePdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  profilePhoto?: string;
  onOpenDigitalCv?: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  profilePhoto,
  onOpenDigitalCv
}) => {
  // View mode: default to the official attached PDF document
  const [viewMode, setViewMode] = useState<'pdf' | 'interactive'>('pdf');
  const [selectedTemplate] = useState<ResumeTemplateType>('orb');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [copiedMarkdown, setCopiedMarkdown] = useState<boolean>(false);

  useEffect(() => {
    QRCode.toDataURL(PERSONAL_INFO.github, {
      width: 140,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    })
      .then((url) => setQrCodeDataUrl(url))
      .catch((err) => console.error('QR generation error:', err));
  }, []);

  if (!isOpen) return null;

  const handleDownloadPdf = () => {
    soundEffects.playSuccess();
    downloadPdfResume('orb');
  };

  const handleOpenPdf = () => {
    soundEffects.playClick();
    openPdfInNewTab('orb');
  };

  const handleCopyMarkdown = () => {
    soundEffects.playSuccess();
    const md = generateMarkdownResume();
    navigator.clipboard.writeText(md);
    setCopiedMarkdown(true);
    setTimeout(() => setCopiedMarkdown(false), 2500);
  };

  const handleDownloadJson = () => {
    soundEffects.playSuccess();
    const jsonStr = generateJsonResume();
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kefyalew_Assefa_Resume.json';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 500);
  };

  const handleDownloadTextResume = () => {
    soundEffects.playSuccess();
    const content = generatePlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Kefyalew_Assefa_CV_Orb.txt`;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 500);
  };

  // Featured projects for the Craft-CV Orb template
  const featuredProjects = Array.from(
    new Map(
      [
        PROJECTS.find(p => p.id === 'hu-student-clearance') || PROJECTS[0],
        PROJECTS.find(p => p.id === 'human-disease-detection') || PROJECTS[4],
        PROJECTS.find(p => p.id === 'telecom-portal') || PROJECTS[1],
        PROJECTS.find(p => p.id === 'cyber-scanner') || PROJECTS[3] || PROJECTS[2],
      ]
        .filter((p): p is typeof PROJECTS[number] => Boolean(p))
        .map(p => [p.id, p])
    ).values()
  );

  // Key skills with 5-dot Orb rating
  const orbSkills = [
    { name: 'Python', score: 5 },
    { name: 'TypeScript / JS', score: 5 },
    { name: 'React & Next.js', score: 5 },
    { name: 'Node.js & Express', score: 4 },
    { name: 'PostgreSQL & SQL', score: 5 },
    { name: 'C++ / OOP Systems', score: 4 },
    { name: 'Machine Learning', score: 4 },
    { name: 'Computer Networks', score: 5 },
    { name: 'Docker & Linux', score: 4 },
    { name: 'Git & Version Control', score: 5 },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-5xl max-h-[96vh] sm:max-h-[92vh] flex flex-col rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
        >
          {/* Modal Header & Actions Bar */}
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 shrink-0">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-500 font-bold">
                  <FileText className="w-4 h-4" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Curriculum Vitae — Craft-CV "Orb" Template
                </h2>
                <a
                  href="https://craft-cv.com/generator/?cvid=3291496&l=en#orb"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/30 text-[10px] font-mono font-bold transition-colors"
                  title="View original Craft-CV Orb reference"
                >
                  <span>Template: Craft-CV Orb</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                Universal, neat & modern 2-page tech layout with circular avatar orb and 5-dot rating indicators
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleDownloadPdf}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold font-mono flex items-center gap-2 shadow-lg shadow-sky-600/20 hover:scale-[1.02] active:scale-98 transition-all cursor-pointer"
                title="Download the attached official CV PDF"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Official CV PDF</span>
              </button>

              <button
                onClick={handleOpenPdf}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Open PDF in New Tab / Print"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Preview PDF</span>
              </button>

              <button
                onClick={handleCopyMarkdown}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Copy Markdown"
              >
                {copiedMarkdown ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden md:inline">{copiedMarkdown ? 'Copied!' : 'MD'}</span>
              </button>

              <button
                onClick={handleDownloadJson}
                className="px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold font-mono flex items-center gap-1 transition-colors cursor-pointer"
                title="Download JSON Resume Format"
              >
                <FileCode className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden lg:inline">JSON</span>
              </button>

              <button
                onClick={handleDownloadTextResume}
                className="px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold font-mono flex items-center gap-1 transition-colors cursor-pointer"
                title="Download Plain Text Format"
              >
                <span>.TXT</span>
              </button>

              <button
                onClick={() => {
                  soundEffects.playClick();
                  onClose();
                }}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Subheader: View Mode Switcher (Attached Official PDF vs Interactive View) */}
          <div className="px-4 sm:px-6 py-2.5 bg-sky-50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <button
                onClick={() => {
                  soundEffects.playClick();
                  setViewMode('pdf');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'pdf'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Official Attached PDF</span>
              </button>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  setViewMode('interactive');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'interactive'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Interactive HTML View</span>
              </button>
            </div>

            <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-[11px]">
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Attached Official File Verified
              </span>
              <span>•</span>
              <span className="font-mono">KEFYALEW__ASSEFA_CV_3462e7ed.pdf</span>
            </div>
          </div>

          {/* Conditional View: PDF Document Embed vs Interactive View */}
          {viewMode === 'pdf' ? (
            <div className="p-3 sm:p-6 w-full flex-1 min-h-[68vh] flex flex-col items-center bg-slate-100/60 dark:bg-slate-950/80">
              <div className="w-full max-w-4xl h-[68vh] sm:h-[72vh] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-slate-950 flex flex-col">
                <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-300 shrink-0">
                  <span className="flex items-center gap-2 text-cyan-400 font-bold truncate">
                    <FileText className="w-4 h-4 shrink-0 text-sky-400" />
                    <span>KEFYALEW__ASSEFA_CV_3462e7ed.pdf</span>
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={handleOpenPdf}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Open PDF in new tab"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Full Page</span>
                    </button>
                    <button
                      onClick={handleDownloadPdf}
                      className="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
                      title="Download this PDF directly"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
                <iframe
                  src={`${ATTACHED_CV_PATH}#view=FitH&toolbar=1`}
                  className="w-full h-full flex-1 border-0 bg-white"
                  title="Official Kefyalew Assefa CV PDF"
                />
              </div>
            </div>
          ) : (
            /* Authentic Craft-CV "Orb" Interactive In-App Document View */
            <div className="p-2 sm:p-6 md:p-8 overflow-y-auto overflow-x-hidden font-sans text-slate-700 dark:text-slate-200 text-sm bg-slate-100/60 dark:bg-slate-950/80 w-full max-w-full">
            
            {/* Paper Container (Styled to reflect A4 Craft-CV Orb design) */}
            <div className="max-w-4xl mx-auto w-full bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              
              {/* Two Column Grid: Left Sidebar (Craft-CV Orb) + Right Main Panel */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-0 md:min-h-[800px] w-full">
                
                {/* ======================================================== */}
                {/* LEFT SIDEBAR: THE ORB PANEL (approx 33% width / 4 cols) */}
                {/* ======================================================== */}
                <div className="md:col-span-4 bg-slate-50/90 dark:bg-slate-950/80 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 p-6 sm:p-7 space-y-6">
                  
                  {/* 1. Circular Avatar "Orb" */}
                  <div className="flex flex-col items-center text-center">
                    <div className="relative">
                      {/* Outer Decorative Halo */}
                      <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-sky-400 to-blue-600 opacity-30 blur-xs" />
                      
                      {/* Circular Avatar Orb with vibrant ring */}
                      <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-slate-900 border-[3px] border-sky-500 shadow-xl">
                        <img
                          src={profilePhoto || PERSONAL_INFO.profileImage}
                          alt={PERSONAL_INFO.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/photo.jpg';
                          }}
                        />
                      </div>

                      {/* Small Active Orb Bead */}
                      <span className="absolute bottom-1 right-2 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-950 shadow-sm" />
                    </div>

                    <div className="mt-4">
                      <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-tight">
                        {PERSONAL_INFO.name}
                      </h2>
                      <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 mt-0.5">
                        B.Sc. Computer Science
                      </p>
                    </div>

                    {/* Divider with central Orb bead */}
                    <div className="w-full flex items-center justify-center my-3 relative">
                      <div className="w-full h-[1px] bg-slate-200 dark:border-slate-800" />
                      <span className="absolute w-2 h-2 rounded-full bg-sky-500 ring-2 ring-white dark:ring-slate-900" />
                    </div>
                  </div>

                  {/* 2. Contact Section */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-sky-500 ring-2 ring-sky-500/20" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Contact
                      </h3>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <span className="block text-[10px] font-mono uppercase text-slate-400">Location</span>
                        <span className="font-medium text-slate-700 dark:text-slate-300">{PERSONAL_INFO.location}</span>
                      </div>

                      <div>
                        <span className="block text-[10px] font-mono uppercase text-slate-400">Phone</span>
                        <a href={`tel:${PERSONAL_INFO.phone.split('/')[0].trim()}`} className="font-medium text-sky-600 dark:text-sky-400 hover:underline">
                          {PERSONAL_INFO.phone}
                        </a>
                      </div>

                      <div>
                        <span className="block text-[10px] font-mono uppercase text-slate-400">Email</span>
                        <a href={`mailto:${PERSONAL_INFO.email}`} className="font-medium text-sky-600 dark:text-sky-400 hover:underline break-all">
                          {PERSONAL_INFO.email}
                        </a>
                      </div>

                      <div>
                        <span className="block text-[10px] font-mono uppercase text-slate-400">LinkedIn</span>
                        <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="font-medium text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1">
                          kefyalew-assefa <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>

                      <div>
                        <span className="block text-[10px] font-mono uppercase text-slate-400">GitHub</span>
                        <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="font-medium text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1">
                          github.com/Kefyalew-08 <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>

                      <div>
                        <span className="block text-[10px] font-mono uppercase text-slate-400">Clearance System</span>
                        <a href="https://huscs.vercel.app/" target="_blank" rel="noreferrer" className="font-medium text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1">
                          huscs.vercel.app <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* 3. Skills with 5-Orb Visual Rating (The signature Craft-CV Orb feature) */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-sky-500 ring-2 ring-sky-500/20" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Skills
                      </h3>
                    </div>

                    <div className="space-y-2">
                      {orbSkills.map((skill) => (
                        <div key={skill.name} className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-800 dark:text-slate-200">{skill.name}</span>
                          <div className="flex items-center gap-1 shrink-0">
                            {[1, 2, 3, 4, 5].map((dot) => (
                              <span
                                key={dot}
                                className={`w-2 h-2 rounded-full transition-colors ${
                                  dot <= skill.score
                                    ? 'bg-sky-500 ring-1 ring-sky-500/30'
                                    : 'bg-slate-200 dark:bg-slate-700'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 4. Languages Section */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-sky-500 ring-2 ring-sky-500/20" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Languages
                      </h3>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">English</div>
                          <div className="text-[10px] text-slate-400">Professional Working</div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <span key={dot} className="w-2 h-2 rounded-full bg-sky-500" />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">Amharic</div>
                          <div className="text-[10px] text-slate-400">Native / Bilingual</div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <span key={dot} className="w-2 h-2 rounded-full bg-sky-500" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 5. Soft Skills */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-sky-500 ring-2 ring-sky-500/20" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Soft Skills
                      </h3>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {SOFT_SKILLS.map((trait) => (
                        <div key={trait} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                          <span>{trait}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 6. Scannable QR Code Orb Card */}
                  {qrCodeDataUrl && (
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-xs">
                      <img src={qrCodeDataUrl} alt="Portfolio QR Code" className="w-24 h-24 mx-auto rounded-lg" />
                      <div className="mt-2 text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400">
                        SCAN WITH CAMERA
                      </div>
                      <div className="text-[9px] text-slate-400">
                        View Live Demos & Repositories
                      </div>
                    </div>
                  )}

                  <div className="pt-2 text-[9px] font-mono text-slate-400 text-center">
                    Craft-CV • Orb Template Specification
                  </div>
                </div>

                {/* ======================================================== */}
                {/* RIGHT MAIN PANEL (approx 67% width / 8 cols)             */}
                {/* ======================================================== */}
                <div className="md:col-span-8 p-6 sm:p-8 space-y-7">
                  
                  {/* Main Header */}
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
                      {PERSONAL_INFO.name}
                    </h1>
                    <div className="text-xs sm:text-sm font-bold font-mono text-sky-600 dark:text-sky-400 tracking-wider mt-1">
                      FULL-STACK DEVELOPER & COMPUTER SCIENTIST
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      B.Sc. in Computer Science (Magna Cum Laude) • Software Engineering & Applied AI
                    </div>

                    {/* Horizontal Orb Accent Divider */}
                    <div className="w-full flex items-center my-3 relative">
                      <div className="w-full h-[1.5px] bg-slate-200 dark:bg-slate-800" />
                      <span className="absolute left-10 w-2.5 h-2.5 rounded-full bg-sky-500 ring-2 ring-white dark:ring-slate-900" />
                    </div>
                  </div>

                  {/* 1. About Me / Profile */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-3 h-3 rounded-full bg-sky-500 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-white" />
                      </div>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        About Me
                      </h2>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {PERSONAL_INFO.bio}
                    </p>
                  </div>

                  {/* 2. Work Experience (with Circular Orb Timeline) */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-3 h-3 rounded-full bg-sky-500 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-white" />
                      </div>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Work Experience
                      </h2>
                    </div>

                    <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1.5px] before:bg-slate-200 dark:before:bg-slate-800">
                      {EXPERIENCE.map((exp) => (
                        <div key={exp.id} className="relative space-y-1.5">
                          {/* Circular Orb Node on timeline */}
                          <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-white dark:border-slate-900 shadow-xs" />

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              {exp.role}
                            </h4>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-[10px] font-bold self-start sm:self-auto">
                              {exp.period}
                            </span>
                          </div>

                          <div className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                            {exp.company} <span className="text-slate-400 font-normal">| {exp.location}</span>
                          </div>

                          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 pt-1">
                            {exp.description.map((point, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-1.5">
                                <span className="text-sky-500 mt-0.5">•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.technologies && exp.technologies.length > 0 && (
                            <div className="text-[11px] font-mono text-slate-400 pt-1">
                              Stack: {exp.technologies.join(' • ')}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Education & Distinction */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-3 h-3 rounded-full bg-sky-500 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-white" />
                      </div>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Education & Academic Distinction
                      </h2>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white text-sm">
                            {EDUCATION[0].degree} in {EDUCATION[0].field}
                          </div>
                          <div className="text-xs text-sky-600 dark:text-sky-400">
                            {EDUCATION[0].institution}, <span className="text-slate-400">{EDUCATION[0].location}</span>
                          </div>
                        </div>
                        <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-mono text-xs font-bold self-start sm:self-auto">
                          GPA: {EDUCATION[0].gpa} (Magna Cum Laude)
                        </div>
                      </div>

                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                        Period: {EDUCATION[0].period}
                      </div>

                      <div className="text-xs text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-200 dark:border-slate-700/60">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">Core Coursework:</span>{' '}
                        {EDUCATION[0].coursework.slice(0, 8).join(' • ')}
                      </div>
                    </div>
                  </div>

                  {/* 4. Key Featured Projects */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-3 h-3 rounded-full bg-sky-500 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-white" />
                      </div>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Featured Projects & Codebase
                      </h2>
                    </div>

                    <div className="space-y-3.5">
                      {featuredProjects.map((proj) => (
                        <div
                          key={proj.id}
                          className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 transition-colors space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-sky-500" />
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                                {proj.title}
                              </h4>
                            </div>

                            {proj.liveUrl ? (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-2 py-0.5 rounded-md bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 text-[10px] font-mono font-bold inline-flex items-center gap-1 transition-colors"
                              >
                                <span>{proj.liveUrl.includes('huscs') ? 'Demo: huscs.vercel.app' : 'Live Demo'}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            ) : proj.githubUrl ? (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-mono inline-flex items-center gap-1"
                              >
                                <span>Source Code</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            ) : null}
                          </div>

                          <div className="text-[10px] font-mono uppercase text-sky-500 font-semibold">
                            {proj.category}
                          </div>

                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            {proj.shortDescription}
                          </p>

                          <div className="text-[11px] font-mono text-slate-400">
                            Tech: {proj.tags.join(' • ')}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 5. Verified Certifications */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <div className="w-3 h-3 rounded-full bg-sky-500 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-white" />
                      </div>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Verified Certifications & Accreditations
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {CERTIFICATES_LIST.map((cert) => (
                        <div
                          key={cert.title}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div>
                            <div className="font-semibold text-slate-800 dark:text-slate-200">{cert.title}</div>
                            <div className="text-[10px] text-slate-400">{cert.issuer}</div>
                          </div>
                          {cert.link && (
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] font-mono text-sky-500 hover:underline shrink-0"
                            >
                              Verify
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 6. Professional Recruitment Declaration (Craft-CV GDPR Clause) */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                    <div className="font-bold font-mono text-slate-700 dark:text-slate-300 text-[10px] uppercase">
                      Legal & Recruitment Consent (Craft-CV Standard)
                    </div>
                    <p>
                      I hereby authorize the processing of my personal data for recruitment and professional evaluation purposes in accordance with global data protection regulations. All statements in this CV are authentic and verifiable.
                    </p>
                  </div>

                  {/* Footer Bar */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono">
                    <span>{PERSONAL_INFO.name} — Curriculum Vitae</span>
                    <span>Craft-CV "Orb" Flagship Layout</span>
                  </div>

                </div>
              </div>
            </div>
          </div>
          )}

          {/* Modal Bottom Footer Actions */}
          <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Official Attached File: KEFYALEW__ASSEFA_CV_3462e7ed.pdf</span>
            </div>

            <div className="flex items-center gap-2">
              {onOpenDigitalCv && (
                <button
                  onClick={() => {
                    soundEffects.playClick();
                    onOpenDigitalCv();
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-mono font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/20 transition-colors cursor-pointer"
                >
                  Open Digital CV
                </button>
              )}

              <button
                onClick={handleDownloadPdf}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold flex items-center gap-2 shadow-md hover:scale-[1.02] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Official CV PDF</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
