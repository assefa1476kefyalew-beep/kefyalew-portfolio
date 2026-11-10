import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES, EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { CommandOutput } from '../types';
import { soundEffects } from '../utils/audio';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  setDarkMode
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-xs font-mono text-cyan-300">
          <div>🚀 Kefyalew's CS Developer CLI v2.5 [Type <span className="text-amber-400 font-bold">help</span> to view available commands]</div>
          <div className="text-slate-400">Computer Science Graduate | Full-Stack & Systems Developer</div>
        </div>
      ),
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    soundEffects.playTerminalBeep();
    setCmdHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    let outputResult: React.ReactNode = null;
    let isError = false;

    switch (cmd) {
      case 'help':
        outputResult = (
          <div className="space-y-1 text-xs font-mono">
            <div className="text-amber-400 font-bold">Available Commands:</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-1 text-slate-300">
              <div><span className="text-cyan-400">about</span> - CS bio & overview</div>
              <div><span className="text-cyan-400">skills</span> - Tech stack matrix</div>
              <div><span className="text-cyan-400">projects</span> - Showcase list</div>
              <div><span className="text-cyan-400">education</span> - Degree & GPA</div>
              <div><span className="text-cyan-400">experience</span> - Internships & TA</div>
              <div><span className="text-cyan-400">contact</span> - Email & socials</div>
              <div><span className="text-cyan-400">sudo hire</span> - Offer full-time role</div>
              <div><span className="text-cyan-400">cat resume.txt</span> - ASCII resume</div>
              <div><span className="text-cyan-400">theme</span> - Toggle light/dark</div>
              <div><span className="text-cyan-400">clear</span> - Reset terminal screen</div>
            </div>
          </div>
        );
        break;

      case 'about':
        outputResult = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <div className="text-indigo-400 font-bold">{PERSONAL_INFO.name}</div>
            <div>{PERSONAL_INFO.bio}</div>
            <div className="text-emerald-400">Status: {PERSONAL_INFO.status}</div>
          </div>
        );
        break;

      case 'skills':
        outputResult = (
          <div className="space-y-2 text-xs font-mono">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.name}>
                <div className="text-cyan-400 font-bold">{cat.name}:</div>
                <div className="text-slate-300 pl-3">
                  {cat.skills.map((s) => `${s.name} (${s.level}%)`).join(', ')}
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        outputResult = (
          <div className="space-y-2 text-xs font-mono">
            <div className="text-amber-400 font-bold">Featured Projects:</div>
            {PROJECTS.map((p) => (
              <div key={p.id} className="pl-2 border-l-2 border-indigo-500">
                <div className="text-cyan-300 font-bold">{p.title} [{p.category}]</div>
                <div className="text-slate-400">{p.shortDescription}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        outputResult = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <div className="text-emerald-400 font-bold">{EDUCATION[0].degree} in {EDUCATION[0].field}</div>
            <div>{EDUCATION[0].institution} • {EDUCATION[0].period}</div>
            <div>GPA: <span className="text-amber-300 font-bold">{EDUCATION[0].gpa}</span> (Magna Cum Laude)</div>
          </div>
        );
        break;

      case 'experience':
        outputResult = (
          <div className="space-y-2 text-xs font-mono">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id}>
                <div className="text-cyan-300 font-bold">{exp.role} @ {exp.company} ({exp.period})</div>
                <div className="text-slate-400">{exp.description[0]}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        outputResult = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <div>Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="text-cyan-400 underline">{PERSONAL_INFO.email}</a></div>
            <div>Location: {PERSONAL_INFO.location}</div>
            <div>GitHub: {PERSONAL_INFO.github}</div>
            <div>LinkedIn: {PERSONAL_INFO.linkedin}</div>
          </div>
        );
        break;

      case 'sudo hire':
      case 'sudo hire me':
        soundEffects.playSuccess();
        outputResult = (
          <div className="p-3 rounded bg-emerald-950 border border-emerald-500/50 text-emerald-300 text-xs font-mono space-y-1">
            <div className="font-bold text-sm">🎉 OFFER ACCEPTED!</div>
            <div>Permission granted! Contacting {PERSONAL_INFO.email} right away to finalize full-time software engineering onboarding.</div>
          </div>
        );
        break;

      case 'cat resume.txt':
        outputResult = (
          <div className="p-3 bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono space-y-2">
            <div className="text-cyan-400 font-bold">=================== RESUME BRIEF ===================</div>
            <div>NAME: {PERSONAL_INFO.name}</div>
            <div>DEGREE: {EDUCATION[0].degree} in CS ({EDUCATION[0].gpa})</div>
            <div>SKILLS: Python, TypeScript, React, Node.js, C++, SQL, Algorithms</div>
            <div>CONTACT: {PERSONAL_INFO.email}</div>
            <div className="text-cyan-400 font-bold">===================================================</div>
          </div>
        );
        break;

      case 'theme':
        setDarkMode(!darkMode);
        outputResult = <div className="text-xs font-mono text-cyan-400">Theme switched!</div>;
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        isError = true;
        outputResult = (
          <div className="text-xs font-mono text-rose-400">
            Command not recognized: "{cmd}". Type <span className="text-amber-400 underline">help</span> for command list.
          </div>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        command: cmd,
        output: outputResult,
        timestamp: new Date().toLocaleTimeString(),
        isError
      }
    ]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = historyIndex < cmdHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx] || '');
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            soundEffects.playClick();
            onClose();
          }}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-3xl h-[520px] max-h-[88vh] rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden flex flex-col z-10 text-white font-mono"
        >
          {/* Top Window Bar */}
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500 cursor-pointer" onClick={onClose} />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>

            <div className="text-xs text-slate-400 flex items-center gap-2 font-mono">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              <span>assefa@cs-portfolio: ~</span>
            </div>

            <button
              onClick={() => {
                soundEffects.playClick();
                onClose();
              }}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Screen Body */}
          <div className="p-4 flex-1 overflow-y-auto space-y-4 text-xs font-mono leading-relaxed">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.command !== 'welcome' && (
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-emerald-400 font-bold">assefa@cs-portfolio:~$</span>
                    <span className="text-white font-bold">{item.command}</span>
                  </div>
                )}
                <div>{item.output}</div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Prompt Input Form */}
          <form onSubmit={handleCommandSubmit} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
            <span className="text-emerald-400 font-bold text-xs">assefa@cs-portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help', 'skills', 'projects'..."
              className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none placeholder-slate-600 font-mono"
            />
            <button type="submit" className="text-slate-400 hover:text-cyan-400">
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
