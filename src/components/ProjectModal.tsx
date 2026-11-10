import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Github, Layers, Sparkles, CheckCircle2, Play, Code2, ShieldAlert, Cpu } from 'lucide-react';
import { Project } from '../types';
import { soundEffects } from '../utils/audio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  darkMode: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, darkMode }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'demo'>('overview');
  
  // Interactive Code Scanner Demo State
  const [codeSnippet, setCodeSnippet] = useState<string>(
    'function processUserOrders(orders) {\n  for(let i=0; i<orders.length; i++) {\n    for(let j=0; j<orders.length; j++) {\n      // O(N^2) nested loop bug\n      checkDuplicates(orders[i], orders[j]);\n    }\n  }\n}'
  );
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  if (!project) return null;

  const handleSimulateScan = () => {
    soundEffects.playTerminalBeep();
    setScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setScanning(false);
      setScanResult(
        "⚡ Analysis Complete:\n1. [Performance]: Found O(N^2) quadratic time complexity inside nested loop.\n2. [Fix Suggestion]: Refactor using Hash Set lookup for O(N) linear time execution.\n3. [Security]: Input array validation recommended."
      );
      soundEffects.playSuccess();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            soundEffects.playClick();
            onClose();
          }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative w-full max-w-4xl max-h-[92vh] flex flex-col my-auto rounded-3xl border shadow-2xl overflow-hidden z-10 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-6 pb-3 sm:pb-4 flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-500/10 text-indigo-500 mb-2">
                {project.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {project.title}
              </h2>
            </div>

            <button
              onClick={() => {
                soundEffects.playClick();
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Navigation Tabs */}
          <div className="px-4 sm:px-8 pt-3 sm:pt-4 flex gap-2 border-b border-slate-200 dark:border-slate-800 shrink-0 overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-3 text-xs font-bold font-mono border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              Project Overview
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`pb-3 text-xs font-bold font-mono border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'architecture'
                  ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              Architecture & Stack
            </button>
            {project.demoType && (
              <button
                onClick={() => setActiveTab('demo')}
                className={`pb-3 text-xs font-bold font-mono border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'demo'
                    ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Live Interactive Demo</span>
              </button>
            )}
          </div>

          {/* Modal Body Content */}
          <div className="p-4 sm:p-8 flex-1 min-h-0 overflow-y-auto space-y-6">
            
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden h-64 sm:h-72 border border-slate-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-2">Description</h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.fullDescription}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-3">Key Highlights</h3>
                  <div className="space-y-2">
                    {project.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-slate-950 text-slate-200 border border-slate-800 space-y-4 font-mono text-xs">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold border-b border-slate-800 pb-3">
                    <Layers className="w-4 h-4" />
                    <span>System Topology & Stack Breakdown</span>
                  </div>
                  {project.architecture ? (
                    project.architecture.map((arch, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                        {arch}
                      </div>
                    ))
                  ) : (
                    <p className="text-slate-400">Detailed multi-tier architecture diagram available on request.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'demo' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-950 text-white border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
                    <span className="flex items-center gap-2 text-cyan-400">
                      <Code2 className="w-4 h-4" />
                      <span>Interactive Code Scanner Simulator</span>
                    </span>
                    <span>Gemini AI Engine</span>
                  </div>

                  <textarea
                    rows={6}
                    value={codeSnippet}
                    onChange={(e) => setCodeSnippet(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-400 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />

                  <button
                    onClick={handleSimulateScan}
                    disabled={scanning}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-xs font-bold font-mono flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    {scanning ? (
                      <span className="animate-pulse">Scanning Code for Anti-Patterns...</span>
                    ) : (
                      <>
                        <Cpu className="w-4 h-4" />
                        <span>Run Security & Complexity Scan</span>
                      </>
                    )}
                  </button>

                  {scanResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-slate-900 border border-emerald-500/30 text-xs font-mono text-emerald-300 whitespace-pre-line"
                    >
                      {scanResult}
                    </motion.div>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Modal Footer Links */}
          <div className="p-6 sm:p-8 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-mono font-medium flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-sm"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-mono font-medium flex items-center gap-2 hover:bg-indigo-500 transition-colors shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
