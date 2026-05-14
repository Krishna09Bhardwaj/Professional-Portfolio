import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, ShieldCheck, Cpu, Globe, FolderCode, Mail, User, Briefcase, Code2, Sparkles, ExternalLink, Github, Send, Loader2 } from 'lucide-react';
import { resumeData } from '../data/resume';
import { cn } from '../lib/utils';
import { getCommandSuggestion } from '../services/aiService';

type HistoryItem = {
  id: string;
  command: string;
  output: React.ReactNode;
  timestamp: string;
};

interface TerminalProps {
  externalCommand?: string | null;
  onCommandExecuted?: () => void;
}

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('sending');
    
    // Using Formspree for integration
    const formspreeKey = import.meta.env.VITE_FORMSPREE_KEY || 'mqenjkrb';
    
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Terminal Contact from ${formData.name}`
        })
      });

      if (response.ok) {
        setStatus('sent');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Transmission failure:', error);
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-4 space-y-3"
      >
        <div className="flex items-center gap-2 text-secondary-lime">
          <ShieldCheck className="w-5 h-5" />
          <span className="font-bold tracking-widest uppercase text-sm">Transmission Successful</span>
        </div>
        <p className="text-gray-400 text-xs leading-relaxed italic">
          Your packet has been routed to human_inbox[krishna]. Expect a response on the next synchronization cycle.
        </p>
      </motion.div>
    );
  }

  if (status === 'error') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-4 space-y-3"
      >
        <div className="flex items-center gap-2 text-accent-amber">
          <Sparkles className="w-5 h-5 animate-pulse" />
          <span className="font-bold tracking-widest uppercase text-sm">Packet Collision Detected</span>
        </div>
        <p className="text-gray-400 text-xs leading-relaxed italic">
          Encryption handshake failed or network node unreachable. Please use <span className="text-primary-cyan underline cursor-pointer" onClick={() => window.open(`mailto:krishna09bhardwaj@gmail.com`)}>manual link</span>.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="text-[10px] text-primary-cyan uppercase font-bold border border-primary-cyan/30 px-2 py-1 rounded hover:bg-primary-cyan/10 transition-colors"
        >
          Retry Handshake
        </button>
      </motion.div>
    );
  }

  return (
    <div className="py-4 space-y-4 max-w-lg" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center gap-2 text-primary-cyan mb-2">
        <Mail className="w-4 h-4" />
        <span className="font-bold uppercase tracking-widest text-xs">Direct Link [Secure]</span>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4 font-mono">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-gray-500 uppercase tracking-tighter">Origin_Name</label>
            <input 
              required
              type="text" 
              placeholder="YOUR NAME"
              className="w-full bg-white/5 border border-white/10 p-2 rounded text-xs text-white focus:outline-none focus:border-primary-cyan/50 placeholder:text-white/10"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-gray-500 uppercase tracking-tighter">Callback_Address</label>
            <input 
              required
              type="email" 
              placeholder="EMAIL@DOMAIN.COM"
              className="w-full bg-white/5 border border-white/10 p-2 rounded text-xs text-white focus:outline-none focus:border-primary-cyan/50 placeholder:text-white/10"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        </div>
        
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 uppercase tracking-tighter">Data_Payload</label>
          <textarea 
            required
            rows={4}
            placeholder="TYPE_YOUR_MESSAGE_HERE..."
            className="w-full bg-white/5 border border-white/10 p-2 rounded text-xs text-white focus:outline-none focus:border-primary-cyan/50 placeholder:text-white/10 resize-none"
            value={formData.message}
            onChange={e => setFormData({ ...formData, message: e.target.value })}
          />
        </div>

        <button 
          disabled={status === 'sending'}
          className="flex items-center gap-2 px-4 py-2 bg-primary-cyan/10 border border-primary-cyan/30 text-primary-cyan hover:bg-primary-cyan hover:text-black transition-all cursor-pointer rounded disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="w-3 h-3 animate-spin" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Encrypting...</span>
            </>
          ) : (
            <>
              <Send className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Send Signal</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default function Terminal({ externalCommand, onCommandExecuted }: TerminalProps) {
  const [input, setInput] = useState('');
  const [cursorPos, setCursorPos] = useState(0);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isAutoTyping, setIsAutoTyping] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isBooting, setIsBooting] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync cursor position whenever input changes or ref changes
  useEffect(() => {
    if (inputRef.current) {
      setCursorPos(inputRef.current.selectionStart || 0);
    }
  }, [input]);

  useEffect(() => {
    if (externalCommand && !isBooting && !isAutoTyping) {
      setIsAutoTyping(true);
      let i = 0;
      setInput('');
      
      const typingInterval = setInterval(() => {
        const text = externalCommand.slice(0, i + 1);
        setInput(text);
        setCursorPos(text.length);
        i++;
        
        if (i >= externalCommand.length) {
          clearInterval(typingInterval);
          setTimeout(() => {
            handleCommand(externalCommand);
            setInput('');
            setCursorPos(0);
            setIsAutoTyping(false);
            onCommandExecuted?.();
          }, 600);
        }
      }, 40);

      return () => clearInterval(typingInterval);
    }
  }, [externalCommand, isBooting]);

  useEffect(() => {
    if (isBooting || input.trim().length === 0) {
      setSuggestion(null);
      return;
    }

    // Immediate local suggestion check for snappier feel
    const projectCmds = resumeData.projects.map(p => `cat projects/${p.id}`);
    const skillCmds = Object.values(resumeData.skills).flat().map(s => `whois ${s.toLowerCase().replace(/ /g, '_')}`);
    const baseCommands = [
      'help', 'whois', 'contact', 'contact-me', 'projects', 'ls projects', 'skills', 'experience', 
      'socials', 'scan', 'system', 'clear', 'ls', 'cat bio.md', 
      'cat skills.json', 'cat experience.log', 'resume', 'download resume', 'ping krishna', 'cat certifications'
    ];
    const ALL_COMMANDS = [...baseCommands, ...projectCmds, ...skillCmds];
    
    const localMatch = ALL_COMMANDS.find(cmd => 
      cmd.toLowerCase().startsWith(input.toLowerCase()) && 
      cmd.toLowerCase() !== input.toLowerCase()
    );

    if (localMatch) {
      setSuggestion(localMatch);
      return;
    }

    // Debounced AI suggestion for fuzzy/complex matches
    const timeoutId = setTimeout(async () => {
      setIsSuggesting(true);
      const suggested = await getCommandSuggestion(input);
      setSuggestion(suggested);
      setIsSuggesting(false);
    }, 800);

    return () => clearTimeout(timeoutId);
  }, [input, isBooting]);

  const bootLines = [
    { text: "[ OK ] SYSTEM_READY: Kernel initialized at 0x1A2B3C", color: "text-secondary-lime" },
    { text: "[ OK ] LOADING_RESUME_DATA... 100% completed", color: "text-secondary-lime" },
    { text: "[ AUTH ] AUTHENTICATED: user 'guest' via web-shell", color: "text-primary-cyan" },
    { text: "Welcome to Krishna's Terminal Portfolio v2.0.4", color: "text-white" },
    { text: "Type 'help' to see available commands.", color: "text-gray-400" },
  ];

  useEffect(() => {
    if (isBooting) {
      // Simulate boot sequence
      const timer = setTimeout(() => setIsBooting(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isBooting]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const projectCmds = resumeData.projects.map(p => `cat projects/${p.id}`);
    const skillCmds = Object.values(resumeData.skills).flat().map(s => `whois ${s.toLowerCase().replace(/ /g, '_')}`);
    const baseCommands = [
      'help', 'whois', 'contact', 'contact-me', 'projects', 'ls projects', 'skills', 'experience', 
      'socials', 'scan', 'system', 'clear', 'ls', 'cat bio.md', 
      'cat skills.json', 'cat experience.log', 'resume', 'download resume', 'ping krishna', 'cat certifications'
    ];
    const ALL_COMMANDS = [...baseCommands, ...projectCmds, ...skillCmds];

    // Simple Levenshtein distance for command suggestions
    const getLevenshteinDistance = (a: string, b: string): number => {
      const matrix = Array.from({ length: a.length + 1 }, (_, i) => [i]);
      for (let j = 1; j <= b.length; j++) matrix[0][j] = j;
      for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
          const cost = a[i - 1] === b[j - 1] ? 0 : 1;
          matrix[i][j] = Math.min(
            matrix[i - 1][j] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j - 1] + cost
          );
        }
       matrix[i] = matrix[i]; // No-op for TS
      }
      return matrix[a.length][b.length];
    };

    const findClosestCommand = (userInput: string) => {
      let closest = '';
      let minDistance = Infinity;
      
      for (const cmd of ALL_COMMANDS) {
        const dist = getLevenshteinDistance(userInput.toLowerCase(), cmd.toLowerCase());
        if (dist < minDistance && dist <= 3) { // Threshold of 3 characters
          minDistance = dist;
          closest = cmd;
        }
      }
      return closest;
    };

    const cleanCmd = cmd.trim().toLowerCase();
    let output: React.ReactNode = null;

    if (cleanCmd.startsWith('cat projects/')) {
      const projectId = cleanCmd.replace('cat projects/', '').trim();
      const project = resumeData.projects.find(p => p.id === projectId);
      
      if (project) {
        output = (
          <div className="py-2 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <h2 className="text-secondary-lime text-xl font-bold uppercase tracking-widest">{project.name}</h2>
              <span className="text-gray-500 font-mono text-xs">{project.date}</span>
            </div>
            {project.subtitle && <p className="text-primary-cyan italic text-sm">{project.subtitle}</p>}
            <ul className="space-y-2 my-4">
              {project.highlights.map((h, j) => (
                <li key={j} className="text-gray-300 leading-relaxed flex gap-3 text-sm">
                  <span className="text-primary-cyan mt-1 shrink-0 italic font-bold">#</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-4 pt-2">
              {project.github && (
                <motion.a 
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={project.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-cyan hover:text-white transition-colors border border-primary-cyan/30 px-3 py-1.5 bg-primary-cyan/5 rounded"
                >
                  <Github className="w-3 h-3" />
                  Source Code
                </motion.a>
              )}
              {project.demo && (
                <motion.a 
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={project.demo} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary-lime hover:text-white transition-colors border border-secondary-lime/30 px-3 py-1.5 bg-secondary-lime/5 rounded"
                >
                  <ExternalLink className="w-3 h-3" />
                  Live Demo
                </motion.a>
              )}
            </div>

            <div className="space-y-2">
              <h4 className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Stack Trace</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/10 text-xs text-primary-cyan/80">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      } else {
        output = <div className="text-accent-amber">Project not found: {projectId}. Use 'ls projects' to see valid IDs.</div>;
      }
    } else if (cleanCmd.startsWith('whois ')) {
      const skillName = cleanCmd.replace('whois ', '').trim().toLowerCase().replace(/_/g, ' ');
      const allSkills = Object.values(resumeData.skills).flat();
      const skillMatched = allSkills.find(s => s.toLowerCase() === skillName);

      if (skillMatched) {
        output = (
          <div className="py-2 space-y-2">
            <h2 className="text-white font-bold flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary-cyan" />
              {skillMatched}
            </h2>
            <p className="text-gray-400 text-sm">
              Level: <span className="text-secondary-lime font-bold">EXPERT</span> (Simulated Proficiency)
            </p>
            <p className="text-gray-500 text-xs italic">
              Used extensively in production pipelines and AI engineering tasks for Krishna Bhardwaj.
            </p>
          </div>
        );
      } else if (skillName === 'guest' || skillName === 'me') {
        // Fallback to original whois behavior if someone types "whois guest" or similar
        handleCommand('whois');
        return;
      } else {
        output = <div className="text-accent-amber">No data found for skill: {skillName}.</div>;
      }
    } else {
      switch (cleanCmd) {
        case 'help':
        output = (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 md:gap-y-1 py-1">
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">help</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">List available commands</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">ping krishna</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Real-time availability status</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">whois</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Brief professional bio</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">contact</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Krishna's contact info</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">contact-me</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Send a direct message</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">cat certifications</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">View professional credentials</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">projects / ls projects</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Explore technical projects</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">skills</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Technical competency map</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">experience</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Professional career log</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">socials</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Communication & networking</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">resume</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Download CV/Resume (PDF)</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">scan</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Run security heuristics</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">system</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Hardware & network data</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between md:contents">
              <span className="text-primary-cyan font-bold sm:font-normal">clear</span>
              <span className="text-gray-400 text-xs sm:text-sm pl-2 sm:pl-0">Reset the viewport</span>
            </div>
          </div>
        );
        break;
      case 'resume':
      case 'download resume':
      case 'download':
        output = (
          <div className="py-2 space-y-3">
            <div className="flex items-center gap-2 text-secondary-lime">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              <span className="font-bold">Resume build engine engaged...</span>
            </div>
            <div className="text-gray-500 text-xs">[*] Collecting latest project data...</div>
            <div className="text-gray-500 text-xs">[*] Hardening PDF metadata...</div>
            <div className="mt-4 p-4 border border-primary-cyan/30 bg-primary-cyan/5 rounded flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">Krishna_Bhardwaj_Resume.pdf</div>
                <div className="text-[10px] text-gray-500">128 KB // CHECKSUM: PASS</div>
              </div>
              <motion.a 
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                href="https://krishna-portfolio-sandy.vercel.app/resume.pdf" 
                target="_blank" 
                rel="noreferrer"
                className="px-4 py-1 bg-primary-cyan text-black font-bold text-xs hover:bg-white transition-colors flex items-center gap-2"
              >
                <Mail className="w-3 h-3" />
                INITIATE_DOWNLOAD
              </motion.a>
            </div>
          </div>
        );
        break;
      case 'scan':
        output = (
          <div className="py-2 space-y-1">
            <div className="text-secondary-lime font-bold">Initiating deep scan...</div>
            <div className="text-gray-500">[*] Scanning localhost (127.0.0.1)</div>
            <div className="text-gray-500">[*] Checking for broken links...</div>
            <div className="text-secondary-lime">[PASS] No orphan routes detected.</div>
            <div className="text-gray-500">[*] Auditing SSL certificates...</div>
            <div className="text-secondary-lime">[PASS] TLS 1.3 active.</div>
            <div className="text-gray-500">[*] Verifying firewall rules...</div>
            <div className="text-secondary-lime">[PASS] Port 22 filtered, Port 3000 exposed.</div>
            <div className="text-primary-cyan font-bold mt-2">Heuristic check complete: 0 vulnerabilities found.</div>
          </div>
        );
        break;
      case 'system':
        output = (
          <div className="py-2 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 max-w-md">
            <div className="flex justify-between sm:contents">
              <span className="text-gray-500 uppercase font-bold text-[10px]">Architecture</span>
              <span className="text-white">x64_v3</span>
            </div>
            <div className="flex justify-between sm:contents">
              <span className="text-gray-500 uppercase font-bold text-[10px]">Core_Modules</span>
              <span className="text-white">GENAI_1.29.0</span>
            </div>
            <div className="flex justify-between sm:contents">
              <span className="text-gray-500 uppercase font-bold text-[10px]">OS_Emulation</span>
              <span className="text-white">AIS_VIRTUAL_ENV</span>
            </div>
            <div className="flex justify-between sm:contents">
              <span className="text-gray-500 uppercase font-bold text-[10px]">Locale</span>
              <span className="text-white">EN_IN</span>
            </div>
            <div className="flex justify-between sm:contents">
              <span className="text-gray-500 uppercase font-bold text-[10px]">Time_Stamp</span>
              <span className="text-white text-xs whitespace-nowrap">{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        );
        break;
      case 'whois':
        output = (
          <div className="py-2 space-y-4">
            <h2 className="text-primary-cyan text-xl font-bold">{resumeData.name}</h2>
            <p className="text-gray-300 max-w-2xl leading-relaxed whitespace-pre-wrap">{resumeData.summary}</p>
            <div className="flex gap-4">
              {resumeData.skills.languages.map(lang => (
                <span key={lang} className="text-secondary-lime text-xs border border-secondary-lime/30 px-2 py-0.5 rounded-full uppercase font-bold">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        );
        break;
      case 'contact':
        output = (
          <div className="py-2 space-y-4">
            <h2 className="text-white font-bold flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary-cyan" />
              Contact Information
            </h2>
            <div className="grid grid-cols-[80px_1fr] gap-x-4 gap-y-2 text-sm">
              <span className="text-gray-500 uppercase font-bold text-xs tracking-widest pt-1">Email</span>
              <motion.a 
                whileHover={{ x: 3 }}
                href={`mailto:${resumeData.email}`} 
                className="text-primary-cyan hover:text-white transition-colors inline-block w-fit"
              >
                {resumeData.email}
              </motion.a>
              <span className="text-gray-500 uppercase font-bold text-xs tracking-widest pt-1">Phone</span>
              <span className="text-gray-300 font-mono tracking-wider">{resumeData.phone}</span>
            </div>
            <p className="text-gray-500 text-[10px] italic pt-2">
              [*] PGP/GPG Encryption available upon request. Virtual node active and receiving packets.
            </p>
          </div>
        );
        break;
      case 'contact-me':
        output = <ContactForm />;
        break;
      case 'ping krishna':
      case 'ping':
        output = (
          <div className="py-4 space-y-6 max-w-2xl">
            <div className="flex items-center gap-3 text-secondary-lime">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="font-bold tracking-widest uppercase">PINGING Krishna Bhardwaj...</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-x-4 gap-y-3 text-sm border border-white/5 p-3 sm:p-4 rounded bg-white/5">
              <span className="text-gray-500 uppercase font-bold text-xs tracking-widest pt-1">Status</span>
              <div className="flex items-center gap-2 text-white">
                <div className="w-3 h-3 rounded-full bg-secondary-lime shadow-[0_0_8px_rgba(163,230,53,0.6)]" />
                AVAILABLE
              </div>

              <span className="text-gray-500 uppercase font-bold text-xs tracking-widest sm:pt-1">Open to</span>
              <span className="text-gray-300">Full-Time Roles · Internships · Collabs</span>

              <span className="text-gray-500 uppercase font-bold text-xs tracking-widest sm:pt-1">Targets</span>
              <span className="text-gray-300">Data Engineering · Data Analytics · Automation</span>

              <span className="text-gray-500 uppercase font-bold text-xs tracking-widest sm:pt-1">Notice</span>
              <span className="text-gray-300 whitespace-pre-wrap">Graduating June 2026 — ready to go full-time</span>

              <span className="text-gray-500 uppercase font-bold text-xs tracking-widest sm:pt-1">Timezone</span>
              <span className="text-gray-300">IST (UTC +5:30)</span>

              <span className="text-gray-500 uppercase font-bold text-xs tracking-widest sm:pt-1">Response</span>
              <span className="text-gray-300">Expect a reply within 24 hours</span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500 italic">Best ping method</span>
              <span className="text-secondary-lime font-bold">➜</span>
              <motion.a 
                whileHover={{ x: 5 }}
                href="mailto:krishna09bhardwaj@gmail.com" 
                className="text-primary-cyan hover:underline hover:text-white transition-colors"
              >
                krishna09bhardwaj@gmail.com
              </motion.a>
            </div>
          </div>
        );
        break;
      case 'cat certifications':
      case 'certifications':
        output = (
          <div className="py-4 font-mono">
            <div className="border border-white/20 rounded-lg overflow-hidden bg-white/5 max-w-2xl shadow-xl">
              <div className="border-b border-white/20 px-4 py-2 flex items-center justify-between text-xs text-gray-400">
                <span className="uppercase tracking-widest font-bold">Certifications</span>
                <Sparkles className="w-3 h-3 text-primary-cyan opacity-50" />
              </div>
              <div className="p-6 space-y-6">
                <div className="flex flex-col sm:flex-row gap-4 items-start border-l-2 border-secondary-lime pl-4">
                  <div className="text-xl shrink-0">✅</div>
                  <div className="space-y-1 w-full">
                    <h3 className="text-white font-bold text-base sm:text-lg leading-tight">Oracle OCI Generative AI Certified Professional</h3>
                    <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] gap-x-2 text-xs">
                      <span className="text-gray-500">Issued by</span>
                      <span className="text-gray-300">: Oracle</span>
                      <span className="text-gray-500">Valid until</span>
                      <span className="text-gray-300">: July 2026</span>
                    </div>
                    <div className="pt-2">
                      <div className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">What it means:</div>
                      <p className="text-gray-400 text-sm leading-relaxed italic">
                        Certified to build and work with enterprise-grade Gen AI on Oracle Cloud
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-start border-l-2 border-primary-cyan pl-4">
                  <div className="text-xl animate-spin-slow shrink-0">🔄</div>
                  <div className="space-y-1 w-full">
                    <h3 className="text-white font-bold text-base sm:text-lg leading-tight">Grandmaster of Silicon Sorcery</h3>
                    <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] gap-x-2 text-xs">
                      <span className="text-gray-500">Status</span>
                      <span className="text-secondary-lime font-bold uppercase tracking-widest">: IN PROGRESS</span>
                    </div>
                    <div className="pt-2">
                      <div className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Mission briefing:</div>
                      <p className="text-gray-400 text-sm leading-relaxed italic">
                        Mastering the dark arts of high-frequency data engineering and autonomous AI orchestration.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        break;
      case 'projects':
      case 'ls projects':
        output = (
          <div className="py-2 space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-gray-500 text-xs mb-2"
            >
              FOUND {resumeData.projects.length} PROJECTS. USE 'cat projects/[id]' FOR FULL SOURCE.
            </motion.div>
            {resumeData.projects.map((p, index) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.1,
                  ease: [0.23, 1, 0.32, 1] 
                }}
                className="border-l-2 border-primary-cyan/30 pl-4 py-1 group hover:border-primary-cyan transition-colors"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                  <div className="flex items-center gap-2">
                    <motion.a 
                      whileHover={{ x: 3 }}
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-cyan font-bold hover:text-white transition-colors cursor-pointer"
                    >
                      {p.name}
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 font-mono text-[10px] tracking-tighter hover:text-white transition-colors cursor-pointer"
                      title="View Source on GitHub"
                    >
                      [{p.id}]
                    </motion.a>
                  </div>
                  <span className="text-gray-500 text-xs font-bold uppercase shrink-0">{p.date}</span>
                </div>
                <ul className="space-y-1.5 my-2">
                  {p.highlights.map((h, j) => (
                    <li key={j} className="text-sm text-gray-400 flex gap-2 leading-relaxed">
                      <span className="text-primary-cyan/60 shrink-0 mt-1">»</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-2">
                  {p.tech.map(t => (
                    <span key={t} className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-400">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        );
        break;
      case 'skills':
        output = (
          <div className="py-2 space-y-8">
            <div className="text-gray-500 text-xs uppercase tracking-widest hidden md:block">
              TIP: USE 'whois [skill_name]' FOR DEEP INSPECTION
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-primary-cyan font-bold uppercase text-xs tracking-widest">Core Languages & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {[...resumeData.skills.languages, ...resumeData.skills.backend].map(s => (
                    <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 text-sm hover:border-primary-cyan/50 cursor-default transition-colors">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-secondary-lime font-bold uppercase text-xs tracking-widest">Infrastructure & Ops</h3>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.infra.map(s => (
                    <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 text-sm hover:border-secondary-lime/50 cursor-default transition-colors">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
        break;
      case 'experience':
        output = (
          <div className="py-2 space-y-6">
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-primary-cyan before:rounded-full">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-primary-cyan font-bold">{exp.role} @ {exp.company}</h3>
                  <span className="text-gray-500 text-xs font-bold uppercase">{exp.period}</span>
                </div>
                <ul className="space-y-2">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="text-sm text-gray-400 flex gap-2">
                      <span className="text-primary-cyan/60">»</span> {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
        break;
      case 'socials':
        output = (
          <div className="py-2 flex gap-8">
            {resumeData.socials.map(s => (
              <motion.a 
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                key={s.name} 
                href={s.url} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-primary-cyan transition-colors group"
              >
                <div className="p-2 border border-white/10 rounded group-hover:border-primary-cyan transition-colors">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="font-bold text-sm tracking-widest">{s.name}</span>
              </motion.a>
            ))}
          </div>
        );
        break;
      case 'ls':
        output = (
          <div className="py-2 flex gap-6">
            <span className="text-accent-amber">bio.md</span>
            <span className="text-secondary-lime">skills.json</span>
            <span className="text-primary-cyan">experience.log</span>
            <span className="text-white">projects/</span>
          </div>
        );
        break;
      case 'cat bio.md':
      case 'cat bio':
        handleCommand('whois');
        return;
      case 'cat skills.json':
      case 'cat skills':
        handleCommand('skills');
        return;
      case 'cat experience.log':
      case 'cat experience':
        handleCommand('experience');
        return;
      case 'clear':
        setHistory([]);
        return;
      case '':
        return;
      default:
        const suggestion = findClosestCommand(cmd);
        output = (
          <div className="space-y-2">
            <div className="text-accent-amber">
              Command not found: '{cmd}'. Type 'help' for available commands.
            </div>
            {suggestion && (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-500 italic">Wanna land on this?</span>
                <motion.button 
                  whileHover={{ scale: 1.05, x: 3 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCommand(suggestion)}
                  className="text-primary-cyan font-bold hover:underline cursor-pointer flex items-center gap-1"
                >
                  {suggestion}
                  <Sparkles className="w-3 h-3" />
                </motion.button>
              </div>
            )}
          </div>
        );
    }
  }

    if (output) {
      setHistory(prev => [...prev, {
        id: Math.random().toString(36).substring(2, 11),
        command: cmd,
        output,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      }]);
      setCommandHistory(prev => [cmd, ...prev].slice(0, 50)); // Keep last 50 commands
      setHistoryIndex(-1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab' || (e.key === 'ArrowRight' && (inputRef.current?.selectionStart || 0) === input.length)) {
      if (suggestion) {
        e.preventDefault();
        setInput(suggestion);
        setCursorPos(suggestion.length);
        setSuggestion(null);
      }
    }
    
    // Track cursor position for other keys too
    setTimeout(() => {
      if (inputRef.current) {
        setCursorPos(inputRef.current.selectionStart || 0);
      }
    }, 0);

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
        setCursorPos(commandHistory[newIndex].length);
      }
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
        setCursorPos(commandHistory[newIndex].length);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
        setCursorPos(0);
      }
    }

    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
      setCursorPos(0);
      setSuggestion(null);
    }
  };

  return (
    <div 
      className="glass rounded-xl overflow-hidden glow-cyan flex flex-col w-full max-w-4xl h-[600px] mb-8"
      onClick={(e) => {
        const target = e.target as HTMLElement;
        if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
          inputRef.current?.focus();
        }
      }}
    >
      {/* Terminal Header */}
      <div className="bg-white/5 px-3 sm:px-4 py-2 sm:py-3 border-b border-white/5 flex items-center justify-between">
        <div className="flex gap-1.5 sm:gap-2">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f]" />
        </div>
        <div className="flex items-center gap-2 text-gray-500 font-bold text-[9px] sm:text-xs uppercase tracking-widest truncate max-w-[180px] sm:max-w-none">
          <ShieldCheck className="w-3 h-3 shrink-0" />
          <span className="truncate">SESSION: krishna@portfolio</span>
        </div>
        <div className="w-8 sm:w-12" />
      </div>

      {/* Terminal Body */}
      <div 
        ref={scrollRef}
        className="flex-1 p-3 sm:p-6 overflow-y-auto font-mono text-sm space-y-4 scroll-smooth"
      >
        <AnimatePresence mode="popLayout">
          {isBooting ? (
            <motion.div 
              key="boot-sequence"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ 
                opacity: 0,
                filter: 'blur(10px)',
                transition: { duration: 0.8 }
              }}
              className="space-y-1"
            >
              {bootLines.map((line, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className={line.color}
                >
                  {line.text}
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {history.map((item) => (
                  <motion.div 
                    key={item.id} 
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ 
                      opacity: 0,
                      x: Math.random() * 100 - 50,
                      y: -100,
                      scale: 1.1,
                      filter: "blur(12px) brightness(1.2) contrast(0.8) grayscale(1)",
                      transition: {
                        duration: 1.5,
                        ease: [0.4, 0, 0.2, 1],
                      }
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="space-y-2 origin-center"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-secondary-lime font-bold shrink-0">➜</span>
                      <span className="text-primary-cyan font-bold shrink-0">~</span>
                      <span className="text-white break-all">{item.command}</span>
                      <span className="text-gray-600 text-[10px] ml-auto font-bold uppercase shrink-0 hidden sm:inline">{item.timestamp}</span>
                    </div>
                    <div className="pl-6 group transition-all duration-300">
                      {item.output}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              <div className="flex items-center gap-3 group pt-4">
                <span className="text-secondary-lime font-bold">➜</span>
                <span className="text-primary-cyan font-bold">~</span>
                <div className="flex-1 flex items-center relative font-mono text-sm overflow-hidden">
                  {/* Invisible but functional input */}
                  <input
                    ref={inputRef}
                    autoFocus
                    spellCheck={false}
                    className="absolute inset-0 bg-transparent border-none outline-none text-transparent caret-transparent w-full z-20"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onSelect={() => setCursorPos(inputRef.current?.selectionStart || 0)}
                    disabled={isBooting || isAutoTyping}
                  />
                  
                  {/* Visual layer */}
                  <div className="flex items-center z-10 pointer-events-none whitespace-pre min-h-[1.5em] relative w-full">
                    <span className="text-white">{input}</span>
                    
                    {/* Suggestion Suffix - Only show if cursor is at the end */}
                    {suggestion && !isBooting && !isAutoTyping && cursorPos === input.length && suggestion.toLowerCase().startsWith(input.toLowerCase()) && (
                      <span className="text-white/40 italic">
                        {suggestion.slice(input.length)}
                      </span>
                    )}

                    {/* Placeholder when empty */}
                    {!isBooting && !input && !suggestion && !isAutoTyping && (
                      <span className="text-white/40 italic">
                        try 'help' to navigate
                      </span>
                    )}

                    {/* Cursor Layer */}
                    {!isBooting && !isAutoTyping && (
                      <span 
                        className="terminal-cursor absolute z-20 pointer-events-none"
                        style={{ 
                          left: `${cursorPos}ch`
                        }}
                      />
                    )}

                    {/* Suggestion Icon & Hint */}
                    {suggestion && !isBooting && !isAutoTyping && (
                      <motion.div
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="ml-4 flex items-center gap-2 px-1.5 py-0.5 rounded bg-primary-cyan/5 border border-primary-cyan/20 absolute"
                        style={{ left: `${Math.max(input.length, suggestion.length) + 2}ch` }}
                      >
                        <Sparkles className="w-3 h-3 text-primary-cyan animate-pulse" />
                        <span className="text-[9px] text-primary-cyan font-bold uppercase tracking-tighter whitespace-nowrap">Tab to auto-fill</span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Terminal Footer */}
      <div className="bg-white/5 px-3 sm:px-4 py-2 border-t border-white/5 flex flex-wrap items-center justify-between text-[8px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-widest gap-2">
        <div className="flex gap-3 sm:gap-4">
          <div className="flex items-center gap-1"><Cpu className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> STABLE</div>
          <div className="flex items-center gap-1 font-mono">UTF-8</div>
        </div>
        <div className="flex gap-3 sm:gap-4 items-center">
          <div className="hidden sm:block">HISTORY: {history.length}</div>
          <div className="flex items-center gap-1 text-primary-cyan"><Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> ONLINE</div>
        </div>
      </div>
    </div>
  );
}
