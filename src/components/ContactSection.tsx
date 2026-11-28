import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, Check, Copy, Github, Linkedin, Sparkles, MapPin, MessageSquare, ExternalLink, ArrowRight, RefreshCw } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';

interface ContactSectionProps {
  darkMode: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ darkMode }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'redirecting' | 'sent'>('idle');
  const [lastMethod, setLastMethod] = useState<'gmail' | 'mailto'>('gmail');
  const [copiedBody, setCopiedBody] = useState(false);

  const handleCopyEmail = () => {
    soundEffects.playSuccess();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildEmailBody = (name: string, email: string, message: string) => {
    return `Hello Kefyalew,

${message}

--------------------------------------------------
Sender Details:
Name: ${name}
Email: ${email}
Sent via Portfolio: ${typeof window !== 'undefined' ? window.location.origin : 'Kefyalew Portfolio'}`;
  };

  const getGmailUrl = (name = formData.name, email = formData.email, subject = formData.subject, message = formData.message) => {
    const body = buildEmailBody(name, email, message);
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: PERSONAL_INFO.email,
      su: subject || `Portfolio Message from ${name || 'Visitor'}`,
      body: body
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  };

  const getMailtoUrl = (name = formData.name, email = formData.email, subject = formData.subject, message = formData.message) => {
    const body = buildEmailBody(name, email, message);
    const encodedSubject = encodeURIComponent(subject || `Portfolio Message from ${name || 'Visitor'}`);
    const encodedBody = encodeURIComponent(body);
    return `mailto:${PERSONAL_INFO.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  const handleSend = (method: 'gmail' | 'mailto') => {
    setLastMethod(method);
    soundEffects.playTerminalBeep();
    setStatus('redirecting');

    const url = method === 'gmail' ? getGmailUrl() : getMailtoUrl();

    // Trigger redirection / open window
    if (method === 'gmail') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = url;
    }

    setTimeout(() => {
      soundEffects.playSuccess();
      setStatus('sent');
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend('gmail');
  };

  const handleCopyDraft = () => {
    const text = buildEmailBody(formData.name, formData.email, formData.message);
    navigator.clipboard.writeText(text);
    setCopiedBody(true);
    soundEffects.playSuccess();
    setTimeout(() => setCopiedBody(false), 2000);
  };

  return (
    <section id="contact" className="py-20 relative w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Let's Build Together
          </h2>
          <p className={`text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Open for full-time Software Engineer positions, backend engineering roles, and innovative projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info & Quick Copy Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div
              className={`p-6 sm:p-8 rounded-3xl border transition-all ${
                darkMode
                  ? 'bg-slate-900/80 border-slate-800 text-white shadow-xl'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <h3 className="text-xl font-bold tracking-tight mb-4">Direct Communication</h3>
              
              <div className="space-y-4 text-xs sm:text-sm">
                
                {/* Email Box */}
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Email Address</div>
                      <div className="font-mono font-bold text-xs sm:text-sm truncate">{PERSONAL_INFO.email}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PERSONAL_INFO.email)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 transition-colors flex items-center gap-1 text-xs font-mono font-bold"
                      title="Direct Compose in Gmail"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">Gmail</span>
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                      title="Copy Email"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Phone Numbers Box */}
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Phone / Telegram</div>
                      <div className="font-mono font-bold text-xs sm:text-sm truncate">{PERSONAL_INFO.phone}</div>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Location</div>
                    <div className="font-bold">{PERSONAL_INFO.location}</div>
                  </div>
                </div>

                {/* Availability Badge */}
                <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-3 font-semibold">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <span>Actively Interviewing for Full-Time Roles</span>
                </div>

              </div>

              {/* Social Channels */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-xl bg-slate-950 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div
              className={`p-6 sm:p-8 rounded-3xl border transition-all ${
                darkMode
                  ? 'bg-slate-900/80 border-slate-800 text-white shadow-xl'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Send Me a Message</h3>
                </div>
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={() => setLastMethod('gmail')}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                      lastMethod === 'gmail'
                        ? 'bg-rose-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Gmail Web</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLastMethod('mailto')}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                      lastMethod === 'mailto'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Mail className="w-3 h-3" />
                    <span>Mail App</span>
                  </button>
                </div>
              </div>

              {status === 'sent' ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center shadow-inner">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {lastMethod === 'gmail' ? 'Redirected to Gmail Web Compose!' : 'Opening in Default Mail Client!'}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                      Your message has been formatted and prefilled to <strong className="font-mono text-slate-900 dark:text-slate-200">{PERSONAL_INFO.email}</strong>.
                    </p>
                  </div>

                  {/* Draft Summary Card */}
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-left text-xs font-mono space-y-2">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                      <span className="font-bold uppercase tracking-wider text-slate-500">Draft Summary</span>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-bold"
                      >
                        {copiedBody ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedBody ? 'Copied' : 'Copy Full Text'}</span>
                      </button>
                    </div>
                    <div><span className="text-slate-400">Recipient:</span> <span className="font-semibold text-slate-800 dark:text-slate-200">{PERSONAL_INFO.email}</span></div>
                    <div><span className="text-slate-400">Subject:</span> <span className="text-slate-800 dark:text-slate-200">{formData.subject || 'Portfolio Inquiry'}</span></div>
                    <div><span className="text-slate-400">From:</span> <span className="text-slate-800 dark:text-slate-200">{formData.name} ({formData.email})</span></div>
                    <div className="text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800/80 line-clamp-4 whitespace-pre-line">
                      {formData.message}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <a
                      href={getGmailUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-md shadow-rose-600/20 transition-all hover:scale-[1.02]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open in Gmail (Web)</span>
                    </a>
                    <a
                      href={getMailtoUrl()}
                      className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02]"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Send Another</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-slate-400 mb-1 font-semibold">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className={`w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-100 border border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-slate-400 mb-1 font-semibold">Your Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className={`w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                          darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-100 border border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-slate-400 mb-1 font-semibold">Subject *</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Full-Time Software Engineer Opportunity"
                      className={`w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-100 border border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-slate-400 mb-1 font-semibold">Message *</label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Kefyalew, we reviewed your Computer Science portfolio and would love to schedule an interview..."
                      className={`w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-100 border border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={status === 'redirecting'}
                      className="flex-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold font-mono text-xs shadow-lg shadow-rose-600/20 flex items-center justify-center gap-2 hover:scale-[1.01] transition-all disabled:opacity-75 cursor-pointer"
                    >
                      {status === 'redirecting' && lastMethod === 'gmail' ? (
                        <span className="animate-pulse">Opening Gmail Web...</span>
                      ) : (
                        <>
                          <ExternalLink className="w-4 h-4" />
                          <span>Send via Gmail (Web)</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={status === 'redirecting'}
                      onClick={() => {
                        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
                          const form = document.querySelector('form');
                          if (form) form.reportValidity();
                          return;
                        }
                        handleSend('mailto');
                      }}
                      className="py-3.5 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold font-mono text-xs border border-slate-700 flex items-center justify-center gap-2 hover:scale-[1.01] transition-all cursor-pointer"
                    >
                      {status === 'redirecting' && lastMethod === 'mailto' ? (
                        <span className="animate-pulse">Opening Mail App...</span>
                      ) : (
                        <>
                          <Mail className="w-4 h-4" />
                          <span>Send via Mail App</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
