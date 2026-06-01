import React from 'react';
import { ShieldCheck, Lock, Cpu } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900/80 py-10 mt-20 text-xs text-slate-500">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        
        {/* Core Cryptographic Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-slate-900">
          <div className="flex items-center gap-2.5 bg-slate-900/20 border border-slate-900 p-3.5 rounded-2xl">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 flex-shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-slate-355 text-[11px]">Local-Only Decryption</span>
              <span className="text-[10px] text-slate-500 mt-0.5">AES-256 symmetric cipher encryption</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-slate-900/20 border border-slate-900 p-3.5 rounded-2xl">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 flex-shrink-0">
              <Cpu className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-slate-355 text-[11px]">Zero-Knowledge Vault</span>
              <span className="text-[10px] text-slate-500 mt-0.5">Master keys never transmit to the server</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-slate-900/20 border border-slate-900 p-3.5 rounded-2xl">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-slate-355 text-[11px]">Mathematical Sandbox</span>
              <span className="text-[10px] text-slate-500 mt-0.5">100% protected client-side sandbox</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright & mock links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-1.5 select-none">
            <span className="font-semibold text-slate-400">Guard<span className="text-emerald-400">Pass</span></span>
            <span className="text-slate-600">|</span>
            <span>&copy; {new Date().getFullYear()} Vault Locker. All rights secured.</span>
          </div>
          
          <div className="flex items-center gap-6 font-medium">
            <a href="#security" className="hover:text-emerald-400 transition-colors">Security Architecture</a>
            <a href="#privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
            <a href="#backup" className="hover:text-emerald-400 transition-colors">Vault Backups</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
