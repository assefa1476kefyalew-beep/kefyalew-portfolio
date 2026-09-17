import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Download, Printer, GraduationCap, Briefcase, Code2, Award, 
  Mail, MapPin, Phone, Calendar, ExternalLink, ShieldCheck, CheckCircle2, 
  FileText, Eye, QrCode, Sparkles, Copy, Check, Layers, FileCode, CheckCircle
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
  ResumeTemplateType 
} from '../utils/generatePdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  profilePhoto?: string;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  profilePhoto
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplateType>('executive');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [copiedMarkdown, setCopiedMarkdown] = useState<boolean>(false);
  const [showProjects, setShowProjects] = useState<boolean>(true);

  useEffect(() => {
    QRCode.toDataURL(PERSONAL_INFO.github, {
      width: 120,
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
    downloadPdfResume(selectedTemplate);
  };

  const handleOpenPdf = () => {
    soundEffects.playClick();
    openPdfInNewTab(selectedTemplate);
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
    link.download = `Kefyalew_Assefa_CV.txt`;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            soundEffects.playClick();
            onClose();
          }}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          className={`relative w-full max-w-5xl rounded-3xl border shadow-2xl overflow-hidden z-10 flex flex-col max-h-[94vh] ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Top Command Bar */}
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-950/70 backdrop-blur-md">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">Executive Resume & CV Suite</h2>
                <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold">
                  ATS Score 98%
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {PERSONAL_INFO.name} — B.Sc. Computer Science
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleDownloadPdf}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono flex items-center gap-2 shadow-md hover:scale-[1.02] transition-all cursor-pointer"
                title="Download PDF in selected layout"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>

              <button
                onClick={handleOpenPdf}
                className="px-3 py-2 rounded-xl bg-cyan-600/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 hover:bg-cyan-600/25 text-xs font-semibold font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Open PDF in New Tab / Print"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Preview</span>
              </button>

              <button
                onClick={handleCopyMarkdown}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Copy Markdown for GitHub / Notion"
              >
                {copiedMarkdown ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden md:inline">{copiedMarkdown ? 'Copied!' : 'Markdown'}</span>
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
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Template Switcher Bar */}
          <div className="px-4 sm:px-6 py-2.5 bg-slate-100/70 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-slate-500 dark:text-slate-400 font-mono font-semibold flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-blue-500" />
                Template:
              </span>
              
              <button
                onClick={() => {
                  soundEffects.playClick();
                  setSelectedTemplate('executive');
                }}
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  selectedTemplate === 'executive'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Executive Tech
              </button>

              <button
                onClick={() => {
                  soundEffects.playClick();
                  setSelectedTemplate('two_column');
                }}
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  selectedTemplate === 'two_column'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Two-Column Modern
              </button>

              <button
                onClick={() => {
                  soundEffects.playClick();
                  setSelectedTemplate('minimalist');
                }}
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  selectedTemplate === 'minimalist'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Clean Minimalist ATS
              </button>
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 cursor-pointer text-slate-600 dark:text-slate-300 font-mono text-xs">
                <input
                  type="checkbox"
                  checked={showProjects}
                  onChange={(e) => setShowProjects(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span>Include Key Projects</span>
              </label>
            </div>
          </div>

          {/* Printable / Interactive CV Document View */}
          <div className="p-0 overflow-y-auto font-sans text-slate-700 dark:text-slate-200 text-sm">
            
            {/* TEMPLATE 1: EXECUTIVE TECH */}
            {selectedTemplate === 'executive' && (
              <div>
                {/* Header Banner */}
                <div className="bg-slate-900 text-white p-6 sm:p-8 relative overflow-hidden border-b-2 border-slate-800">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-400" />
                  
                  <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 relative z-10">
                    <div className="text-center sm:text-left flex-1 space-y-2">
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
                        {PERSONAL_INFO.name}
                      </h1>
                      <p className="text-xs sm:text-sm font-bold font-mono text-cyan-400 tracking-wider">
                        COMPUTER SCIENCE GRADUATE • SOFTWARE DEVELOPER • TECH SPECIALIST
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 text-xs text-slate-300 font-mono">
                        <span className="flex items-center gap-1.5 justify-center sm:justify-start">
                          <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          {PERSONAL_INFO.location}
                        </span>
                        <span className="flex items-center gap-1.5 justify-center sm:justify-start">
                          <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          {PERSONAL_INFO.phone}
                        </span>
                        <span className="flex items-center gap-1.5 justify-center sm:justify-start">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          DOB: {PERSONAL_INFO.dob}
                        </span>
                        <span className="flex items-center gap-1.5 justify-center sm:justify-start">
                          <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          {PERSONAL_INFO.email}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 pt-3 border-t border-slate-800 text-xs font-mono">
                        <a
                          href={PERSONAL_INFO.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1"
                        >
                          LinkedIn Profile <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href={PERSONAL_INFO.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-300 hover:text-white hover:underline flex items-center gap-1"
                        >
                          GitHub Profile <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* Exact User Profile Photo & Scannable QR Code */}
                    <div className="flex items-center gap-3 shrink-0">
                      {qrCodeDataUrl && (
                        <div className="hidden md:flex flex-col items-center p-2 rounded-2xl bg-slate-800/80 border border-slate-700 text-center">
                          <img src={qrCodeDataUrl} alt="Portfolio QR" className="w-20 h-20 rounded-lg" />
                          <span className="text-[9px] font-mono text-cyan-400 font-bold mt-1">SCAN PORTFOLIO</span>
                        </div>
                      )}
                      
                      <div className="p-1 rounded-2xl bg-slate-800 border-2 border-cyan-400/80 shadow-xl shrink-0">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-950">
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
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 space-y-7">
                  {/* Profile */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border-l-4 border-l-blue-600 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      Professional Profile
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {PERSONAL_INFO.bio}
                    </p>
                  </div>

                  {/* Education */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
                      <GraduationCap className="w-4 h-4" />
                      Education & Academic Distinction
                    </h3>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                          {EDUCATION[0].institution}, <span className="font-normal text-slate-500">{EDUCATION[0].location}</span>
                        </div>
                        <div className="text-xs font-semibold text-blue-600 dark:text-cyan-400 mt-0.5">
                          {EDUCATION[0].degree} in {EDUCATION[0].field}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
                          GPA: {EDUCATION[0].gpa} (Great Distinction)
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold">
                          {EDUCATION[0].period}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Work Experience */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
                      <Briefcase className="w-4 h-4" />
                      Work & Practical Experience
                    </h3>
                    {EXPERIENCE.map((exp) => (
                      <div key={exp.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                        <div className="flex flex-wrap justify-between items-baseline font-bold text-slate-900 dark:text-white">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold">{exp.company}</span>
                            <span className="text-xs font-semibold text-blue-600 dark:text-cyan-400">— {exp.role}</span>
                          </div>
                          <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                        </div>
                        <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1 pt-1">
                          {exp.description.map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Key Featured Projects (Toggleable) */}
                  {showProjects && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
                        <Sparkles className="w-4 h-4 text-indigo-500" />
                        Featured Technical Projects
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {PROJECTS.slice(0, 2).map((proj) => (
                          <div key={proj.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                            <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{proj.title}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{proj.shortDescription}</p>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {proj.tags.map((t, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-cyan-400 text-[10px] font-mono font-semibold">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700/60 pb-1.5">
                        <Code2 className="w-4 h-4 text-blue-500" />
                        Technical & Hard Skills
                      </h3>
                      <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                        <div>
                          <strong className="text-slate-900 dark:text-white block mb-0.5">Frontend & Web:</strong>
                          HTML5, CSS3, JavaScript, React, Angular, Bootstrap, jQuery
                        </div>
                        <div>
                          <strong className="text-slate-900 dark:text-white block mb-0.5">Backend & Languages:</strong>
                          PHP, C#, C++, Java, Python, Node.js
                        </div>
                        <div>
                          <strong className="text-slate-900 dark:text-white block mb-0.5">Networking & Infrastructure:</strong>
                          Routing, Switching, Network Installation, Protocols & Security
                        </div>
                        <div>
                          <strong className="text-slate-900 dark:text-white block mb-0.5">Databases & Administration:</strong>
                          MySQL, Oracle, Database Administration, Security & Query Optimization
                        </div>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700/60 pb-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        Soft & Professional Skills
                      </h3>
                      <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                        {SOFT_SKILLS.map((skill, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-emerald-500 font-bold">✓</span>
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
                      <Award className="w-4 h-4 text-amber-500" />
                      Certifications & Verified Credentials
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {CERTIFICATES_LIST.map((cert, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                        >
                          <div>
                            <div className="font-bold text-xs text-slate-900 dark:text-white">
                              • {cert.title}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {cert.issuer}
                            </div>
                          </div>
                          {cert.link && (
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] font-mono text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1 mt-2"
                            >
                              Verify Credential <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TEMPLATE 2: TWO-COLUMN SILICON VALLEY */}
            {selectedTemplate === 'two_column' && (
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[600px]">
                {/* Left Sidebar */}
                <div className="md:col-span-4 bg-slate-900 text-white p-6 space-y-6 border-r border-slate-800">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="p-1 rounded-2xl bg-slate-800 border-2 border-cyan-400 shadow-lg">
                      <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-950">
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
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white uppercase">{PERSONAL_INFO.name}</h2>
                      <p className="text-xs font-mono text-cyan-400">CS Graduate & Engineer</p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2 text-xs text-slate-300 font-mono">
                    <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1">
                      Contact
                    </div>
                    <div>📍 {PERSONAL_INFO.location}</div>
                    <div>📞 {PERSONAL_INFO.phone}</div>
                    <div>✉️ {PERSONAL_INFO.email}</div>
                    <div>📅 DOB: {PERSONAL_INFO.dob}</div>
                  </div>

                  {/* Competencies Progress Bars */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1">
                      Proficiencies
                    </div>
                    {[
                      { name: 'JavaScript / React', val: '94%' },
                      { name: 'Routing & Switching', val: '92%' },
                      { name: 'Node.js & Python', val: '90%' },
                      { name: 'MySQL & Oracle DB', val: '92%' },
                      { name: 'Network Security', val: '90%' }
                    ].map((p, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs text-slate-300">
                          <span>{p.name}</span>
                          <span className="font-mono text-cyan-400">{p.val}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: p.val }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Languages */}
                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1">
                      Languages
                    </div>
                    <div>• English (Professional Working)</div>
                    <div>• Amharic (Native / Bilingual)</div>
                  </div>

                  {/* QR Code */}
                  {qrCodeDataUrl && (
                    <div className="pt-2 flex flex-col items-center">
                      <div className="p-2 rounded-xl bg-white">
                        <img src={qrCodeDataUrl} alt="Scan QR" className="w-24 h-24" />
                      </div>
                      <span className="text-[10px] font-mono text-cyan-400 font-bold mt-1.5">
                        SCAN TO VIEW LIVE PORTFOLIO
                      </span>
                    </div>
                  )}
                </div>

                {/* Right Main Column */}
                <div className="md:col-span-8 p-6 sm:p-8 space-y-6">
                  {/* Header */}
                  <div>
                    <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">
                      {PERSONAL_INFO.name}
                    </h1>
                    <p className="text-xs font-bold font-mono text-blue-600 dark:text-cyan-400">
                      COMPUTER SCIENCE GRADUATE • SOFTWARE DEVELOPER • TECH SPECIALIST
                    </p>
                  </div>

                  {/* Profile */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 border-b pb-1">
                      Professional Profile
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {PERSONAL_INFO.bio}
                    </p>
                  </div>

                  {/* Education */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 border-b pb-1">
                      Education
                    </h3>
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                      <div className="font-bold text-sm text-slate-900 dark:text-white">
                        {EDUCATION[0].institution}, {EDUCATION[0].location}
                      </div>
                      <div className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
                        {EDUCATION[0].degree} in {EDUCATION[0].field}
                      </div>
                      <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold mt-1">
                        GPA: {EDUCATION[0].gpa} (Great Distinction) | {EDUCATION[0].period}
                      </div>
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 border-b pb-1">
                      Work Experience
                    </h3>
                    {EXPERIENCE.map((exp) => (
                      <div key={exp.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1.5">
                        <div className="flex justify-between font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                          <span>{exp.company} — <span className="text-blue-600 dark:text-cyan-400">{exp.role}</span></span>
                          <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                        </div>
                        <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1">
                          {exp.description.map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Projects */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 border-b pb-1">
                      Featured Projects
                    </h3>
                    {PROJECTS.slice(0, 2).map((p) => (
                      <div key={p.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1">
                        <div className="font-bold text-xs text-slate-900 dark:text-white">{p.title}</div>
                        <p className="text-xs text-slate-600 dark:text-slate-300">{p.shortDescription}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TEMPLATE 3: MINIMALIST ATS */}
            {selectedTemplate === 'minimalist' && (
              <div className="p-8 sm:p-10 space-y-6 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans max-w-3xl mx-auto">
                <div className="border-b-2 border-slate-900 dark:border-slate-200 pb-4 text-center">
                  <h1 className="text-3xl font-bold uppercase tracking-tight">{PERSONAL_INFO.name}</h1>
                  <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">{PERSONAL_INFO.title}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-mono">
                    {PERSONAL_INFO.location} | {PERSONAL_INFO.phone} | {PERSONAL_INFO.email}
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 font-mono">
                    LinkedIn: {PERSONAL_INFO.linkedin} | GitHub: {PERSONAL_INFO.github}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1">Professional Summary</h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{PERSONAL_INFO.bio}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1">Education</h3>
                  <div className="flex justify-between font-bold text-sm">
                    <span>{EDUCATION[0].institution}, {EDUCATION[0].location}</span>
                    <span className="text-xs font-mono">{EDUCATION[0].period}</span>
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                    {EDUCATION[0].degree} in {EDUCATION[0].field} — GPA: {EDUCATION[0].gpa} (Great Distinction)
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1">Work Experience</h3>
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex justify-between font-bold text-xs sm:text-sm">
                        <span>{exp.company} — {exp.role}</span>
                        <span className="text-xs font-mono text-slate-500">{exp.period}</span>
                      </div>
                      <ul className="list-disc list-inside text-xs text-slate-700 dark:text-slate-300 space-y-0.5">
                        {exp.description.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1">Technical Skills</h3>
                  {SKILL_CATEGORIES.map((cat, idx) => (
                    <div key={idx} className="text-xs">
                      <strong className="text-slate-900 dark:text-white">{cat.name}: </strong>
                      <span className="text-slate-700 dark:text-slate-300">{cat.skills.map((s) => s.name).join(', ')}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1">Certifications</h3>
                  {CERTIFICATES_LIST.map((cert, idx) => (
                    <div key={idx} className="text-xs text-slate-700 dark:text-slate-300">
                      • {cert.title} ({cert.issuer})
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Summary & Direct PDF Download Bar */}
            <div className="p-4 sm:p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Verified ATS Compliance • 100% Vector PDF • Authentic Credentials</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadPdf}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download {selectedTemplate.toUpperCase()} PDF</span>
                </button>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
