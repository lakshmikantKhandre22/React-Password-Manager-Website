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
    if (!generatedPassword) return { label: 'None', color: 'text-slate-400 border-slate-800 bg-slate-500/5' };
    let score = 0;
    if (generatedPassword.length >= 8) score++;
    if (generatedPassword.length >= 12) score++;
    if (includeUppercase && includeLowercase) score++;
    if (includeNumbers) score++;
    if (includeSymbols) score++;

    if (score <= 2) return { label: 'Weak', color: 'text-red-400 border-red-500/20 bg-red-500/5' };
    if (score <= 4) return { label: 'Medium', color: 'text-amber-400 border-amber-500/20 bg-amber-500/5' };
    return { label: 'Strong Security', color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' };
  };

  const strength = getStrengthScore();

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm z-50 animate-fade-in px-4">
      <div className="glass-panel w-full max-w-md p-6 md:p-8 rounded-2xl border border-slate-800 shadow-2xl relative animate-scale-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-200 transition-colors p-1.5 rounded-lg hover:bg-slate-800"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        <h3 className="text-lg font-bold text-white mb-1">
          Password Generator
        </h3>
        <p className="text-xs text-slate-400 mb-6">Create highly secure random passwords instantly.</p>

        {/* Display Field */}
        <div className="flex items-center gap-2 p-3.5 bg-slate-950/60 border border-slate-800/80 rounded-xl mb-6 relative overflow-hidden group">
          <input
            type="text"
            readOnly
            value={generatedPassword || 'Select options below...'}
            className="bg-transparent flex-1 text-white font-mono text-sm select-all outline-none pr-8 tracking-wider font-semibold"
          />
          <div className="flex items-center gap-1.5">
            <button
              onClick={copyToClipboard}
              disabled={!generatedPassword}
              className="p-2 text-slate-400 hover:text-emerald-400 disabled:opacity-40 transition-colors rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800"
              title="Copy"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Clipboard className="w-4 h-4" />}
            </button>
            <button
              onClick={generatePassword}
              className="p-2 text-slate-400 hover:text-indigo-400 transition-colors rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800"
              title="Regenerate"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Parameters */}
        <div className="space-y-6">
          {/* Length Slider */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-xs font-semibold text-slate-300">Password Length</span>
              <span className="text-xs font-extrabold font-mono text-emerald-400">{length} characters</span>
            </div>
            <input
              type="range"
              min="6"
              max="32"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full accent-emerald-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer border border-slate-800/40"
            />
          </div>

          {/* Toggle Checklist Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setIncludeUppercase(!includeUppercase)}
              className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between cursor-pointer ${
                includeUppercase
                  ? 'bg-emerald-500/5 border-emerald-500/25 text-emerald-400'
                  : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-300 hover:border-slate-700/80'
              }`}
            >
              <span>Uppercase (A-Z)</span>
              {includeUppercase && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
            </button>

            <button
              type="button"
              onClick={() => setIncludeLowercase(!includeLowercase)}
              className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between cursor-pointer ${
                includeLowercase
                  ? 'bg-emerald-500/5 border-emerald-500/25 text-emerald-400'
                  : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-300 hover:border-slate-700/80'
              }`}
            >
              <span>Lowercase (a-z)</span>
              {includeLowercase && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
            </button>

            <button
              type="button"
              onClick={() => setIncludeNumbers(!includeNumbers)}
              className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between cursor-pointer ${
                includeNumbers
                  ? 'bg-emerald-500/5 border-emerald-500/25 text-emerald-400'
                  : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-300 hover:border-slate-700/80'
              }`}
            >
              <span>Numbers (0-9)</span>
              {includeNumbers && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
            </button>

            <button
              type="button"
              onClick={() => setIncludeSymbols(!includeSymbols)}
              className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between cursor-pointer ${
                includeSymbols
                  ? 'bg-emerald-500/5 border-emerald-500/25 text-emerald-400'
                  : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-300 hover:border-slate-700/80'
              }`}
            >
              <span>Symbols (&*#@)</span>
              {includeSymbols && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
            </button>
          </div>

          {/* Strength Badge */}
          <div className={`flex justify-between items-center py-2.5 px-4 border rounded-xl bg-slate-950/20 ${strength.color}`}>
            <span className="text-[10px] uppercase font-bold tracking-wider flex items-center gap-1.5">
              Security Strength
            </span>
            <span className="text-xs font-bold font-mono">
              {strength.label}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-xs font-semibold text-slate-300 hover:text-white border border-slate-800 hover:bg-slate-800/60 rounded-xl transition-all cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                if (generatedPassword) {
                  onUsePassword(generatedPassword);
                  onClose();
                }
              }}
              disabled={!generatedPassword}
              className="flex-[2] py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-extrabold rounded-xl shadow-lg hover:shadow-emerald-500/10 active:scale-[0.98] transition-all cursor-pointer"
            >
              Use Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordGenerator;

