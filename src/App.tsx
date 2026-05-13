/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Terminal as TerminalIcon, 
  Settings, 
  Monitor, 
  Layout, 
  Linkedin, 
  Github, 
  Mail, 
  FileText,
  User,
  Cpu,
  Zap,
  Globe2,
  Box,
  Hash,
  Activity,
  Send
} from 'lucide-react';
import Terminal from './components/Terminal';
import MatrixBackground from './components/MatrixBackground';
import { resumeData } from './data/resume';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('whois');
  const [commandToRun, setCommandToRun] = useState<string | null>(null);

  const navItems = [
    { id: 'whois', label: 'whois' },
    { id: 'projects', label: 'projects' },
    { id: 'skills', label: 'skills' },
    { id: 'experience', label: 'experience' },
    { id: 'contact', label: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setCommandToRun(id);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 w-full z-40 glass border-b h-12">
        <div className="max-w-[1200px] mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-primary-cyan tracking-tight">
            <span className="opacity-70 italic text-sm">krishna@portfolio:</span> 
            <span className="text-secondary-lime">~</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  "text-xs uppercase tracking-[0.2em] font-bold transition-all hover:text-primary-cyan",
                  activeTab === item.id ? "text-primary-cyan border-b-2 border-primary-cyan pb-1" : "text-gray-500"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-primary-cyan">
            <Monitor 
              className="w-4 h-4 cursor-pointer hover:opacity-70 transition-opacity" 
              onClick={() => handleNavClick('scan')}
              title="System Scan"
            />
            <Settings 
              className="w-4 h-4 cursor-pointer hover:opacity-70 transition-opacity" 
              onClick={() => handleNavClick('system')}
              title="System Settings"
            />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 pt-24 pb-12 px-6 max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar - System Navigation */}
        <aside className="lg:col-span-3 space-y-6 hidden lg:block">
          <section className="glass p-5 rounded-xl border-l-4 border-l-primary-cyan">
            <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-widest text-primary-cyan">
              <Activity className="w-3 h-3" />
              System Status
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">UPTIME</span>
                <span className="text-secondary-lime">99.98%</span>
              </div>
              <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "95%" }}
                  className="h-full bg-secondary-lime" 
                />
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">AI ENGINE</span>
                <span className="text-primary-cyan">ACTIVE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">MEM_LOAD</span>
                <span className="text-accent-amber">42%</span>
              </div>
            </div>
          </section>

          <section className="glass p-5 rounded-xl">
            <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
              <Box className="w-3 h-3" />
              File System
            </div>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'bio.md', icon: FileText, color: 'text-accent-amber', command: 'cat bio.md' },
                { label: 'experience.log', icon: Hash, color: 'text-primary-cyan', command: 'cat experience.log' },
                { label: 'skills.json', icon: Layout, color: 'text-secondary-lime', command: 'cat skills.json' },
                { label: 'contact.json', icon: Mail, color: 'text-gray-400', command: 'contact' },
                { label: 'message.sys', icon: Send, color: 'text-primary-cyan', command: 'contact-me' },
                { label: 'projects/', icon: Box, color: 'text-gray-400', command: 'ls projects' },
              ].map((item, i) => (
                <li 
                  key={i} 
                  className="flex items-center gap-3 group cursor-pointer hover:translate-x-1 transition-transform"
                  onClick={() => handleNavClick(item.command)}
                >
                  <item.icon className={cn("w-4 h-4", item.color)} />
                  <span className="text-gray-400 group-hover:text-white transition-colors">{item.label}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>

        {/* Center Main Stage - Terminal */}
        <section className="lg:col-span-9 flex flex-col">
          <Terminal externalCommand={commandToRun} onCommandExecuted={() => setCommandToRun(null)} />
          
          {/* Recent Commits/Log Area */}
          <div className="glass p-4 rounded-xl border border-white/5 bg-black/40">
            <div className="flex items-center gap-2 mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
              <Zap className="w-3 h-3" />
              Active Integration Log
            </div>
            <div className="font-mono text-[10px] space-y-1 text-gray-600">
              <div>[{new Date().getFullYear()}-05-12 18:32:01] INFO: Initializing RAG pipeline...</div>
              <div>[{new Date().getFullYear()}-05-12 18:32:02] DEBUG: ChromaDB connected successfully via vector-proxy.</div>
              <div>[{new Date().getFullYear()}-05-12 18:32:03] WARN: Fallback triggered for primary LLM (timeout).</div>
              <div className="text-secondary-lime opacity-80">[{new Date().getFullYear()}-05-12 18:32:04] SUCCESS: Query resolved via Gemini-Flash-3.0.</div>
              <div>[{new Date().getFullYear()}-05-12 18:32:05] SYSTEM: Session terminal persistent node active.</div>
            </div>
          </div>
        </section>
      </main>

      {/* Social Footer Navigation */}
      <footer className="fixed bottom-0 left-0 w-full glass h-12 border-t z-40 bg-black/80">
        <div className="max-w-[1200px] mx-auto h-full px-6 flex items-center justify-between">
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
            © {new Date().getFullYear()} {resumeData.name.toUpperCase().replace(' ', '_')} // SYSTEM_STABLE
          </div>

          <div className="flex items-center gap-6">
            {resumeData.socials.map(social => {
              const Icon = social.name === 'GitHub' ? Github : social.name === 'LinkedIn' ? Linkedin : Mail;
              return (
                <a 
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-primary-cyan transition-colors"
                >
                  <Icon className="w-3 h-3" />
                  <span className="hidden sm:inline">{social.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </footer>

      {/* Decorative Grid Overlays */}
      <MatrixBackground />
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(0,220,229,0.05)_0%,transparent_50%)]" />
    </div>
  );
}

