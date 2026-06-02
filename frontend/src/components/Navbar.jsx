import React from 'react';
import { ShieldCheck, LogOut } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const getInitials = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-slate-950/60 backdrop-blur-xl border-b border-slate-900/60">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 select-none group cursor-default">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shadow-[0_0_20px_-3px_rgba(16,185,129,0.25)] transition-all duration-300 group-hover:scale-105 group-hover:border-emerald-500/40">
            <ShieldCheck className="w-5.5 h-5.5 text-emerald-400 filter drop-shadow-[0_0_3px_rgba(16,185,129,0.4)]" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white select-none">
            Guard<span className="text-emerald-400">Pass</span>
          </span>
        </div>

        {/* Right side: user info + logout */}
        {user && (
          <div className="flex items-center gap-4">
            {/* User Profile Chip */}
            <div className="flex items-center gap-2.5 pl-2.5 pr-4 py-1.5 rounded-full bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/80 transition-all duration-200">
              {/* Profile Avatar */}
              <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-500/10">
                <span className="text-xs font-bold text-slate-950 font-mono">
                  {getInitials(user.username)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-200 tracking-wide truncate max-w-[100px] sm:max-w-[150px]">
                  {user.username}
                </span>
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>
            </div>

            {/* Logout button */}
            <button
              id="logout-btn"
              onClick={onLogout}
              className="flex items-center gap-2 px-3.5 py-2 text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/8 border border-transparent hover:border-red-500/15 rounded-xl font-semibold transition-all duration-200 bg-transparent cursor-pointer"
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

