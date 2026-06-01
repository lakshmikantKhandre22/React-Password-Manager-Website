import React, { useState } from 'react';
import { Globe, User, Lock, Eye, EyeOff, Sparkles, Shield, RotateCcw } from 'lucide-react';

const PasswordForm = ({
  formData,
  onChange,
  onSubmit,
  onGenerateClick,
  isEditing,
  onCancelEdit,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const getStrengthMetrics = (password) => {
    if (!password) return { percent: 0, label: 'No Password', color: 'bg-slate-700', text: 'text-slate-400' };
    
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    // Max score is 6, map to percentage
    const percent = Math.min((score / 6) * 100, 100);
    
    if (score <= 2) {
      return { percent, label: 'Weak Password', color: 'bg-red-500', text: 'text-red-400' };
    } else if (score <= 4) {
      return { percent, label: 'Fair Password', color: 'bg-amber-500', text: 'text-amber-400' };
    } else if (score <= 5) {
      return { percent, label: 'Good Password', color: 'bg-indigo-500', text: 'text-indigo-400' };
    } else {
      return { percent, label: 'Strong Security', color: 'bg-emerald-500', text: 'text-emerald-400' };
    }
  };

  const strength = getStrengthMetrics(formData.password);

  return (
    <div className="glass-panel p-6 md:p-8 rounded-2xl border border-slate-800 shadow-xl max-w-3xl mx-auto mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Shield className="w-5 h-5 text-emerald-400 animate-pulse-slow" />
          {isEditing ? 'Modify Credentials' : 'Add Secure Credentials'}
        </h2>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 py-1 px-2.5 rounded-lg bg-slate-900 border border-slate-800/80 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Cancel Edit
          </button>
        )}
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Website Name / URL */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 tracking-wide uppercase">Website URL / Name</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
              <input
                type="text"
                name="website"
                placeholder="github.com, Google, etc."
                value={formData.website}
                onChange={onChange}
                required
                className="w-full glass-input pl-10 pr-4 py-3 rounded-xl text-sm"
              />
            </div>
          </div>

          {/* Username / Email */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 tracking-wide uppercase">Username / Email</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
              <input
                type="text"
                name="username"
                placeholder="username or email"
                value={formData.username}
                onChange={onChange}
                required
                className="w-full glass-input pl-10 pr-4 py-3 rounded-xl text-sm"
              />
            </div>
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold text-slate-300 tracking-wide uppercase">Password</label>
            <button
              type="button"
              onClick={onGenerateClick}
              className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors py-0.5 px-2 bg-emerald-500/10 border border-emerald-500/20 rounded-md font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Generate
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="••••••••••••"
              value={formData.password}
              onChange={onChange}
              required
              className="w-full glass-input pl-10 pr-24 py-3 rounded-xl text-sm font-mono tracking-widest"
            />
            
            {/* Action buttons inside input */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-1.5 text-slate-400 hover:text-slate-200 transition-colors hover:bg-white/5 rounded-lg"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Live Strength Meter */}
        {formData.password && (
          <div className={`space-y-1.5 p-3.5 border rounded-xl animate-fade-in transition-all duration-300 ${
            strength.label === 'Weak Password' 
              ? 'bg-red-500/5 border-red-500/20 shadow-[0_0_12px_-4px_rgba(239,68,68,0.12)]' 
              : strength.label === 'Fair Password'
              ? 'bg-amber-500/5 border-amber-500/20 shadow-[0_0_12px_-4px_rgba(245,158,11,0.12)]'
              : strength.label === 'Good Password'
              ? 'bg-indigo-500/5 border-indigo-500/20 shadow-[0_0_12px_-4px_rgba(99,102,241,0.12)]'
              : 'bg-emerald-500/5 border-emerald-500/20 shadow-[0_0_12px_-4px_rgba(16,185,129,0.12)]'
          }`}>
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400 font-medium">Strength Assessment:</span>
              <span className={`text-xs font-bold ${strength.text}`}>{strength.label}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-950/40 rounded-full overflow-hidden">
              <div
                className={`h-full ${strength.color} rounded-full transition-all duration-500`}
                style={{ width: `${strength.percent}%` }}
              />
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold rounded-xl shadow-lg hover:shadow-emerald-500/20 active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          {isEditing ? 'Save Changes' : 'Secure Credentials'}
        </button>
      </form>
    </div>
  );
};

export default PasswordForm;
