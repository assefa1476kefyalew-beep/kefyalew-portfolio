import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, Briefcase, Code2, Award, Mail, MapPin, Phone, 
  Calendar, ExternalLink, ShieldCheck, CheckCircle2, Download, 
  ArrowLeft, UserCheck, Sparkles, QrCode, Share2, Check, Sun, Moon,
  Copy, Globe, Laptop, Server, Database, ShieldAlert, Cpu
} from 'lucide-react';
import { PERSONAL_INFO, EDUCATION, EXPERIENCE, SKILL_CATEGORIES, SOFT_SKILLS, CERTIFICATES_LIST, PROJECTS } from '../data/portfolioData';
import { downloadPdfResume } from '../utils/generatePdf';
import { generateVCardData, generateCustomQrCode, QrDataType, getDigitalCvUrl } from '../utils/qrCvData';
import { soundEffects } from '../utils/audio';

interface DigitalCvViewProps {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  profilePhoto?: string;
  onBackToPortfolio: () => void;
}

export const DigitalCvView: React.FC<DigitalCvViewProps> = ({
  darkMode,
  setDarkMode,
  profilePhoto,
  onBackToPortfolio
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedVCard, setCopiedVCard] = useState(false);
  const [qrType, setQrType] = useState<QrDataType>('digital_cv');
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [showQrModal, setShowQrModal] = useState(false);

  useEffect(() => {
    generateCustomQrCode(qrType, 220).then(setQrCodeUrl);
  }, [qrType]);

  const handleDownloadVCard = () => {
    soundEffects.playSuccess();
    const vcard = generateVCardData();
    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kefyalew_Assefa_Contact.vcf';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 500);
  };

  const handleCopyShareLink = () => {
    soundEffects.playSuccess();
    navigator.clipboard.writeText(getDigitalCvUrl());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className={`min-h-screen w-full max-w-full overflow-x-hidden ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} py-6 px-3 sm:px-6 transition-colors duration-300`}>
      {/* Top Floating Control Bar */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <button
          onClick={() => {
            soundEffects.playClick();
            onBackToPortfolio();
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold font-mono bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Full Portfolio</span>
        </button>

        <div className="flex items-center flex-wrap gap-2">
          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            title="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* QR Code trigger */}
          <button
            onClick={() => {
              soundEffects.playClick();
              setShowQrModal(true);
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold font-mono bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            title="View Scannable QR Code"
          >
            <QrCode className="w-4 h-4 text-cyan-500" />
            <span className="hidden sm:inline">QR Code</span>
          </button>

          {/* Copy Share Link */}
          <button
            onClick={handleCopyShareLink}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold font-mono bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            title="Copy Digital CV Link"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4 text-blue-500" />}
            <span className="hidden sm:inline">{copiedLink ? 'Copied Link!' : 'Share'}</span>
          </button>

          {/* Save to Phone Contacts (vCard) */}
          <button
            onClick={handleDownloadVCard}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold font-mono bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-600/20 transition-colors cursor-pointer"
            title="Save Contact to Phone Contacts"
          >
            <UserCheck className="w-4 h-4" />
            <span>Save Contact</span>
          </button>

          {/* Download Official PDF (Craft-CV Orb) */}
          <button
            onClick={() => {
              soundEffects.playSuccess();
              downloadPdfResume('orb');
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold font-mono bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all cursor-pointer hover:scale-[1.02]"
            title="Download PDF in Craft-CV Orb Template"
          >
            <Download className="w-4 h-4" />
            <span>Craft-CV Orb PDF</span>
          </button>
        </div>
      </div>

      {/* Main CV Container */}
      <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {/* Header Hero Banner */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 relative overflow-hidden border-b-2 border-slate-800">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-400" />
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 relative z-10">
            <div className="text-center sm:text-left flex-1 space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-cyan-400 text-[11px] font-mono font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3 h-3" />
                Verified Digital Curriculum Vitae
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
                {PERSONAL_INFO.name}
              </h1>

              <p className="text-xs sm:text-sm font-bold font-mono text-cyan-400 tracking-wide">
                COMPUTER SCIENCE GRADUATE • SOFTWARE DEVELOPER • TECH SPECIALIST
              </p>

              {/* Direct Quick Action Contact Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4 text-xs text-slate-300 font-mono">
                <span className="flex items-center gap-2 justify-center sm:justify-start">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                  {PERSONAL_INFO.location}
                </span>

                <a 
                  href={`tel:${PERSONAL_INFO.phone.split('/')[0].trim()}`}
                  className="flex items-center gap-2 justify-center sm:justify-start hover:text-cyan-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  {PERSONAL_INFO.phone}
                </a>

                <span className="flex items-center gap-2 justify-center sm:justify-start">
                  <Calendar className="w-4 h-4 text-cyan-400 shrink-0" />
                  DOB: {PERSONAL_INFO.dob}
                </span>

                <a 
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-2 justify-center sm:justify-start hover:text-cyan-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  {PERSONAL_INFO.email}
                </a>
              </div>

              {/* Profiles */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 pt-3 border-t border-slate-800 text-xs font-mono">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1.5 font-bold"
                >
                  LinkedIn Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 hover:text-white hover:underline flex items-center gap-1.5 font-bold"
                >
                  GitHub Repositories <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Photo & Scannable QR badge */}
            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <div className="p-1 rounded-2xl bg-slate-800 border-2 border-cyan-400/80 shadow-xl shrink-0">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-slate-950">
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

        {/* CV Sections Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Quick Call to Action Bar for Mobile Viewers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <a
              href={`tel:${PERSONAL_INFO.phone.split('/')[0].trim()}`}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 flex flex-col items-center justify-center text-center transition-all group"
            >
              <Phone className="w-5 h-5 text-blue-500 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold">Call Directly</span>
              <span className="text-[10px] text-slate-500 font-mono">Mobile / Phone</span>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 dark:hover:border-cyan-500 flex flex-col items-center justify-center text-center transition-all group"
            >
              <Mail className="w-5 h-5 text-cyan-500 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold">Send Email</span>
              <span className="text-[10px] text-slate-500 font-mono">Inquiry / Hire</span>
            </a>

            <button
              onClick={handleDownloadVCard}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 flex flex-col items-center justify-center text-center transition-all group cursor-pointer"
            >
              <UserCheck className="w-5 h-5 text-emerald-500 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold">Save Contact</span>
              <span className="text-[10px] text-slate-500 font-mono">Add to Address Book</span>
            </button>

            <button
              onClick={() => {
                soundEffects.playSuccess();
                downloadPdfResume('orb');
              }}
              className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 hover:border-blue-500 flex flex-col items-center justify-center text-center transition-all group cursor-pointer"
            >
              <Download className="w-5 h-5 text-blue-600 dark:text-cyan-400 mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-blue-600 dark:text-cyan-400">Download CV</span>
              <span className="text-[10px] text-slate-500 font-mono">Official PDF</span>
            </button>
          </div>

          {/* Professional Profile */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border-l-4 border-l-blue-600 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Professional Profile Summary
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <GraduationCap className="w-4 h-4" />
              Education & Academic Distinction
            </h3>
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="font-bold text-slate-900 dark:text-white text-base">
                  {EDUCATION[0].institution}, <span className="font-normal text-slate-500 text-sm">{EDUCATION[0].location}</span>
                </div>
                <div className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
                  {EDUCATION[0].degree} in {EDUCATION[0].field}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  GPA: {EDUCATION[0].gpa} (Great Distinction)
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold">
                  {EDUCATION[0].period}
                </span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <Briefcase className="w-4 h-4" />
              Work & Practical Experience
            </h3>
            <div className="space-y-3">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 font-bold text-slate-900 dark:text-white">
                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base font-bold">{exp.company}</span>
                      <span className="text-xs font-semibold text-blue-600 dark:text-cyan-400">— {exp.role}</span>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1 pt-1">
                    {exp.description.map((d, i) => (
                      <li key={i} className="leading-relaxed">{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills & Hard Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700/60 pb-2">
                <Code2 className="w-4 h-4 text-blue-500" />
                Technical & Hard Skills
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-0.5 text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">Frontend & Web Development:</strong>
                  HTML5, CSS3, JavaScript, React, Angular, Bootstrap, jQuery, Tailwind CSS
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-0.5 text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">Backend & Languages:</strong>
                  PHP, C#, C++, Java, Python, Node.js, Express.js
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-0.5 text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">Networking & Systems:</strong>
                  Routing, Switching, Cisco Packet Tracer, Network Security, Protocols
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-0.5 text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">Databases & Tools:</strong>
                  MySQL, Oracle DB, Git/GitHub, Linux/Windows Administration
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700/60 pb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Soft & Professional Skills
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {SOFT_SKILLS.map((skill, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certifications with Clickable Verification */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <Award className="w-4 h-4 text-amber-500" />
              Verified Certifications & Accreditations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATES_LIST.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      • {cert.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Issuer: {cert.issuer}
                    </div>
                  </div>
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1 mt-3"
                    >
                      Verify Credential on Coursera <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Featured Technical Projects */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              Featured Technical Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{proj.title}</div>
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

          {/* Footer Action Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="space-y-1">
              <h4 className="text-base font-bold">Ready to connect or discuss opportunities?</h4>
              <p className="text-xs text-slate-400 font-mono">Available for software development, IT engineering, and networking roles.</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono transition-colors shadow-lg"
              >
                Get in Touch
              </a>
              <button
                onClick={onBackToPortfolio}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold font-mono transition-colors"
              >
                View Full Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Inspection Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base flex items-center gap-2">
                <QrCode className="w-5 h-5 text-cyan-500" />
                Scannable CV QR Code
              </h3>
              <button
                onClick={() => setShowQrModal(false)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Point your smartphone camera at this code to instantly display all CV information, contact details, and credentials.
            </p>

            {/* QR Format Switcher */}
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-mono font-bold">
              <button
                onClick={() => setQrType('digital_cv')}
                className={`flex-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  qrType === 'digital_cv' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Digital CV URL
              </button>
              <button
                onClick={() => setQrType('vcard')}
                className={`flex-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  qrType === 'vcard' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                vCard (Contacts)
              </button>
              <button
                onClick={() => setQrType('text_summary')}
                className={`flex-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  qrType === 'text_summary' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Text CV
              </button>
            </div>

            {/* Rendered QR */}
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              {qrCodeUrl && (
                <div className="p-3 bg-white rounded-2xl shadow-md">
                  <img src={qrCodeUrl} alt="Scannable CV QR" className="w-48 h-48" />
                </div>
              )}
              <span className="text-[11px] font-mono text-cyan-500 font-bold mt-2">
                {qrType === 'digital_cv' && 'OPENS FULL INTERACTIVE DIGITAL CV'}
                {qrType === 'vcard' && 'IMPORTS FULL CONTACT & CV NOTES TO PHONE'}
                {qrType === 'text_summary' && 'DISPLAYS COMPLETE TEXT CV SUMMARY'}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleCopyShareLink}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono font-bold transition-colors"
              >
                {copiedLink ? 'Link Copied!' : 'Copy Link'}
              </button>
              <button
                onClick={() => setShowQrModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
