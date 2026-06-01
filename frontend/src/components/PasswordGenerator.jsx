import React, { useState, useEffect } from 'react';
import { RefreshCw, Clipboard, Check, X, ShieldAlert, ShieldCheck } from 'lucide-react';

const PasswordGenerator = ({ onUsePassword, onClose, onShowToast }) => {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let allowedChars = '';
    if (includeUppercase) allowedChars += uppercaseChars;
    if (includeLowercase) allowedChars += lowercaseChars;
    if (includeNumbers) allowedChars += numberChars;
    if (includeSymbols) allowedChars += symbolChars;

    if (allowedChars.length === 0) {
      setGeneratedPassword('');
      return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * allowedChars.length);
      password += allowedChars[randomIndex];
    }

    setGeneratedPassword(password);
    setCopied(false);
  };

  useEffect(() => {
    generatePassword();
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  const copyToClipboard = () => {
    if (!generatedPassword) return;
    navigator.clipboard.writeText(generatedPassword);
    setCopied(true);
    if (onShowToast) {
      onShowToast('Copied secure password to clipboard!', 'success');
    }
    setTimeout(() => setCopied(false), 2000);
  };

  const getStrengthScore = () => {
    if (!generatedPassword) return { label: 'None', color: 'text-slate-400 bg-slate-500/10' };
    let score = 0;
    if (generatedPassword.length >= 8) score++;
    if (generatedPassword.length >= 12) score++;
    if (includeUppercase && includeLowercase) score++;
    if (includeNumbers) score++;
    if (includeSymbols) score++;

    if (score <= 2) return { label: 'Weak', color: 'text-red-400 border-red-500/20 bg-red-500/10' };
    if (score <= 4) return { label: 'Medium', color: 'text-amber-400 border-amber-500/20 bg-amber-500/10' };
    return { label: 'Very Strong', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' };
  };

  const strength = getStrengthScore();

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm z-50 animate-fade-in">
      <div className="glass-panel w-full max-w-md p-6 rounded-2xl border border-slate-800 shadow-2xl relative animate-scale-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 transition-colors p-1.5 rounded-lg hover:bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-semibold text-white mb-1 flex items-center gap-2">
          Secure Password Generator
        </h3>
        <p className="text-sm text-slate-400 mb-6">Create highly secure random passwords instantly.</p>

        {/* Display Field */}
        <div className="flex items-center gap-2 p-3 bg-slate-900/60 border border-slate-800 rounded-xl mb-6 relative overflow-hidden group">
          <input
            type="text"
            readOnly
            value={generatedPassword || 'Select options below...'}
            className="bg-transparent flex-1 text-white font-mono text-base select-all outline-none pr-8 tracking-wider"
          />
          <div className="flex items-center gap-1.5">
            <button
              onClick={copyToClipboard}
              disabled={!generatedPassword}
              className="p-2 text-slate-400 hover:text-emerald-400 disabled:opacity-40 transition-colors rounded-lg hover:bg-white/5"
              title="Copy"
            >
              {copied ? <Check className="w-4.5 h-4.5 text-emerald-400" /> : <Clipboard className="w-4.5 h-4.5" />}
            </button>
            <button
              onClick={generatePassword}
              className="p-2 text-slate-400 hover:text-indigo-400 transition-colors rounded-lg hover:bg-white/5"
              title="Regenerate"
            >
              <RefreshCw className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Parameters */}
        <div className="space-y-5">
          {/* Length Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-300">Password Length</span>
              <span className="text-sm font-semibold font-mono text-emerald-400">{length} chars</span>
            </div>
            <input
              type="range"
              min="6"
              max="32"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Toggle Checklist */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 cursor-pointer select-none hover:bg-slate-900/60 transition-colors">
              <input
                type="checkbox"
                checked={includeUppercase}
                onChange={(e) => setIncludeUppercase(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-emerald-500 focus:ring-emerald-500/20 bg-slate-950 border-slate-800 accent-emerald-500"
              />
              <span className="text-xs text-slate-300">A-Z (Uppercase)</span>
            </label>
            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 cursor-pointer select-none hover:bg-slate-900/60 transition-colors">
              <input
                type="checkbox"
                checked={includeLowercase}
                onChange={(e) => setIncludeLowercase(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-emerald-500 focus:ring-emerald-500/20 bg-slate-950 border-slate-800 accent-emerald-500"
              />
              <span className="text-xs text-slate-300">a-z (Lowercase)</span>
            </label>
            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 cursor-pointer select-none hover:bg-slate-900/60 transition-colors">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-emerald-500 focus:ring-emerald-500/20 bg-slate-950 border-slate-800 accent-emerald-500"
              />
              <span className="text-xs text-slate-300">0-9 (Numbers)</span>
            </label>
            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 cursor-pointer select-none hover:bg-slate-900/60 transition-colors">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-emerald-500 focus:ring-emerald-500/20 bg-slate-950 border-slate-800 accent-emerald-500"
              />
              <span className="text-xs text-slate-300">!@#$ (Symbols)</span>
            </label>
          </div>

          {/* Strength Badge */}
          <div className="flex justify-between items-center py-2 px-3 border border-slate-800 bg-slate-900/20 rounded-xl">
            <span className="text-xs text-slate-400 flex items-center gap-1.5">
              {strength.label === 'Weak' ? <ShieldAlert className="w-3.5 h-3.5 text-red-400" /> : <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
              Strength Assessment
            </span>
            <span className={`text-xs font-semibold px-2 py-0.5 border rounded-full ${strength.color}`}>
              {strength.label}
            </span>
          </div>

          {/* Fill Button */}
          <button
            onClick={() => {
              if (generatedPassword) {
                onUsePassword(generatedPassword);
                onClose();
              }
            }}
            disabled={!generatedPassword}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:hover:bg-emerald-500 text-slate-950 font-semibold rounded-xl shadow-lg hover:shadow-emerald-500/10 active:scale-[0.98] transition-all"
          >
            Autofill Password
          </button>
        </div>
      </div>

      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .animate-scale-up {
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default PasswordGenerator;
