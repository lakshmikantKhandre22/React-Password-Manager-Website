import React, { useState } from 'react';
import { Globe, User, Lock, Eye, EyeOff, Sparkles, Shield, X, HelpCircle } from 'lucide-react';

const PasswordForm = ({
  formData,
  onChange,
  onSubmit,
  onGenerateClick,
  isEditing,
  onClose,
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

    const percent = Math.min((score / 6) * 100, 100);
    
    if (score <= 2) {
      return { percent, label: 'Weak', color: 'bg-red-500', text: 'text-red-400', border: 'border-red-500/20', bg: 'bg-red-500/5' };
    } else if (score <= 4) {
      return { percent, label: 'Fair', color: 'bg-amber-500', text: 'text-amber-400', border: 'border-amber-500/20', bg: 'bg-amber-500/5' };
    } else if (score <= 5) {
      return { percent, label: 'Good', color: 'bg-indigo-500', text: 'text-indigo-400', border: 'border-indigo-500/20', bg: 'bg-indigo-500/5' };
    } else {
      return { percent, label: 'Strong', color: 'bg-emerald-500', text: 'text-emerald-400', border: 'border-emerald-500/20', bg: 'bg-emerald-500/5' };
    }
  };

  const strength = getStrengthMetrics(formData.password);

  return (
    <div className="glass-panel w-full max-w-4xl mx-auto p-5 md:p-6 rounded-2xl border border-slate-800/80 shadow-xl text-left mb-8 animate-scale-up">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <h3 className="text-xs font-bold text-slate-200 tracking-wider uppercase">
            {isEditing ? 'Modify Credentials' : 'Add Secure Credentials'}
          </h3>
        </div>
        {isEditing && (
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors py-1 px-2.5 rounded-lg bg-slate-950 border border-slate-800"
          >
            Cancel Edit
          </button>
        )}
      </div>

      {/* Form Content */}
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Website Name / URL */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              Website URL / Name
            </label>
            <input
              type="text"
              name="website"
              placeholder="e.g., github.com, Google"
              value={formData.website}
              onChange={onChange}
              required
              className="w-full glass-input px-4 py-2 rounded-xl text-xs"
            />
          </div>

          {/* Username / Email */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-500" />
              Username / Email
            </label>
            <input
              type="text"
              name="username"
              placeholder="e.g., mail@example.com"
              value={formData.username}
              onChange={onChange}
              required
              className="w-full glass-input px-4 py-2 rounded-xl text-xs"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                Password
              </label>
              <button
                type="button"
                onClick={onGenerateClick}
                className="flex items-center gap-1 text-[9px] text-emerald-400 hover:text-emerald-300 transition-colors py-0.5 px-2 bg-emerald-500/10 border border-emerald-500/20 rounded-md font-semibold"
              >
                <Sparkles className="w-3 h-3 animate-pulse" />
                Generate
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="••••••••••••"
                value={formData.password}
                onChange={onChange}
                required
                className="w-full glass-input pl-4 pr-12 py-2 rounded-xl text-xs font-mono tracking-wide"
              />
              
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200 transition-colors hover:bg-white/5 rounded-lg"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Live Strength Assessment Meter */}
        {formData.password && (
          <div className={`space-y-1.5 p-3 border rounded-xl animate-fade-in transition-all duration-300 ${strength.bg} ${strength.border}`}>
            <div className="flex justify-between items-center">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Strength Assessment</span>
              <span className={`text-[10px] font-bold ${strength.text}`}>{strength.label}</span>
            </div>
            <div className="w-full h-1 bg-slate-950/40 rounded-full overflow-hidden">
              <div
                className={`h-full ${strength.color} rounded-full transition-all duration-500`}
                style={{ width: `${strength.percent}%` }}
              />
            </div>
          </div>
        )}

        {/* Action Button Row */}
        <div className="pt-2 flex gap-3">
          {isEditing && (
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-semibold text-slate-300 hover:text-white border border-slate-800 hover:bg-slate-800/60 rounded-xl transition-all cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
          <button
            type="submit"
            className="flex-[2] py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-extrabold rounded-xl shadow-lg hover:shadow-emerald-500/10 active:scale-[0.99] transition-all cursor-pointer"
          >
            {isEditing ? 'Save Changes' : 'Secure Credentials'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PasswordForm;

