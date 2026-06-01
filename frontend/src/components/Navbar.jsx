import React from 'react';
import { ShieldCheck, LogOut, User } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-slate-950/70 backdrop-blur-md border-b border-slate-900">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 select-none group cursor-default">
          <div className="w-8.5 h-8.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)] transition-transform duration-300 group-hover:scale-105">
            <ShieldCheck className="w-5 h-5 text-emerald-400 filter drop-shadow-[0_0_2px_rgba(16,185,129,0.5)]" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white select-none">
            Guard<span className="text-emerald-400">Pass</span>
          </span>
        </div>

        {/* Right side: user info + logout */}
        {user && (
          <div className="flex items-center gap-3">
            {/* Username chip with Active Status indicator */}
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold tracking-wide">{user.username}</span>
            </div>

            {/* Logout button */}
            <button
              id="logout-btn"
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 rounded-xl font-bold transition-all duration-200 bg-transparent cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
