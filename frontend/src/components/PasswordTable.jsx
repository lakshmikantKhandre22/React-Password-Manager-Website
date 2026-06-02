import React, { useState } from 'react';
import { Search, Clipboard, Check, Trash2, Edit, Eye, EyeOff, ExternalLink, ShieldAlert, Plus } from 'lucide-react';

const getPasswordStrength = (password) => {
  if (!password) return { label: 'None', text: 'text-slate-400', border: 'border-slate-800', bg: 'bg-slate-900/40' };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) {
    return { label: 'Weak', text: 'text-red-400', border: 'border-red-500/20', bg: 'bg-red-500/8' };
  } else if (score <= 4) {
    return { label: 'Fair', text: 'text-amber-400', border: 'border-amber-500/20', bg: 'bg-amber-500/8' };
  } else if (score <= 5) {
    return { label: 'Good', text: 'text-indigo-400', border: 'border-indigo-500/20', bg: 'bg-indigo-500/8' };
  } else {
    return { label: 'Strong', text: 'text-emerald-400', border: 'border-emerald-500/20', bg: 'bg-emerald-500/8' };
  }
};

const PasswordTable = ({
  passwords,
  onEdit,
  onDelete,
  onShowToast,
  searchQuery,
  onSearchChange,
  onAddClick,
}) => {
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [copiedStates, setCopiedStates] = useState({});

  const toggleVisibility = (id) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopy = (text, type, id) => {
    navigator.clipboard.writeText(text);
    setCopiedStates((prev) => ({
      ...prev,
      [`${type}-${id}`]: true,
    }));
    
    if (onShowToast) {
      onShowToast(`Copied ${type} to clipboard!`, 'success');
    }

    setTimeout(() => {
      setCopiedStates((prev) => ({
        ...prev,
        [`${type}-${id}`]: false,
      }));
    }, 2000);
  };

  const getDomain = (url) => {
    try {
      let domain = url;
      if (domain.includes('://')) {
        domain = domain.split('://')[1];
      }
      domain = domain.split('/')[0];
      if (domain.startsWith('www.')) {
        domain = domain.substring(4);
      }
      return domain;
    } catch (e) {
      return '';
    }
  };

  const getFaviconUrl = (website) => {
    const domain = getDomain(website);
    if (!domain || !domain.includes('.')) {
      return null;
    }
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  };

  const formatWebsiteUrl = (url) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    return `https://${url}`;
  };

  const getGradientForText = (text) => {
    const gradients = [
      'from-emerald-500 to-teal-600',
      'from-indigo-500 to-purple-600',
      'from-pink-500 to-rose-600',
      'from-cyan-500 to-blue-600',
      'from-amber-500 to-orange-600',
    ];
    let sum = 0;
    for (let i = 0; i < text.length; i++) {
      sum += text.charCodeAt(i);
    }
    return gradients[sum % gradients.length];
  };

  return (
    <div className="glass-panel rounded-2xl border border-slate-800/80 shadow-xl overflow-hidden max-w-6xl mx-auto">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center p-6 border-b border-slate-800/60 gap-4">
        <div>
          <h3 className="text-base font-bold text-white tracking-wide">Stored Credentials</h3>
          <p className="text-xs text-slate-400 mt-0.5">Manage and copy your saved credentials securely.</p>
        </div>
        
        {/* Search & Actions */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search accounts..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full glass-input pl-10 pr-4 py-2 rounded-xl text-xs"
            />
          </div>
          <button
            onClick={onAddClick}
            className="py-2 px-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        {passwords.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-14 text-center text-slate-500">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
              <ShieldAlert className="w-7 h-7 text-slate-400" />
            </div>
            <h4 className="text-sm font-bold text-slate-300">No Credentials Found</h4>
            <p className="text-xs max-w-xs mt-1 text-slate-400">
              {searchQuery ? "No credentials match your current search query." : "Decrypt and store credentials securely. Create your first record."}
            </p>
            {!searchQuery && (
              <button
                onClick={onAddClick}
                className="mt-5 py-2 px-4 border border-slate-800 hover:border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-slate-200 text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Add Your First Login
              </button>
            )}
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/30 border-b border-slate-800/80 text-[10px] font-bold text-slate-400 uppercase tracking-wider select-none">
                <th className="p-4 pl-6">Website</th>
                <th className="p-4">Username</th>
                <th className="p-4">Password</th>
                <th className="p-4">Security</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30 text-xs">
              {passwords.map((item) => {
                const favicon = getFaviconUrl(item.website);
                const cleanDomain = getDomain(item.website);
                const gradientClass = getGradientForText(item.website);

                return (
                  <tr key={item.id} className="hover:bg-slate-900/20 group transition-all duration-200">
                    {/* Website Column */}
                    <td className="p-4 pl-6 max-w-[220px]">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${gradientClass} flex items-center justify-center overflow-hidden flex-shrink-0 shadow-sm`}>
                          {favicon ? (
                            <img
                              src={favicon}
                              alt=""
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                              }}
                              className="w-4 h-4 object-contain"
                            />
                          ) : null}
                          <span 
                            style={{ display: favicon ? 'none' : 'flex' }}
                            className="text-xs font-bold text-slate-950 font-mono items-center justify-center"
                          >
                            {item.website.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex flex-col truncate">
                          <span className="font-semibold text-slate-200 truncate">{item.website}</span>
                          {cleanDomain && (
                            <a
                              href={formatWebsiteUrl(item.website)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] text-slate-500 hover:text-emerald-400 transition-colors flex items-center gap-0.5 mt-0.5 truncate"
                            >
                              Visit URL
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Username Column */}
                    <td className="p-4 max-w-[180px]">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-300 font-mono truncate">{item.username}</span>
                        <button
                          onClick={() => handleCopy(item.username, 'Username', item.id)}
                          className="p-1 text-slate-500 hover:text-indigo-400 hover:bg-slate-800 rounded opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all flex-shrink-0 cursor-pointer"
                          title="Copy Username"
                        >
                          {copiedStates[`Username-${item.id}`] ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Clipboard className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </td>

                    {/* Password Column */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-300 font-mono font-bold tracking-wider">
                          {visiblePasswords[item.id] ? (
                            <span className="font-normal tracking-normal select-all">{item.password}</span>
                          ) : (
                            '••••••••••••'
                          )}
                        </span>
                        
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-all">
                          <button
                            onClick={() => toggleVisibility(item.id)}
                            className="p-1.5 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded cursor-pointer"
                            title={visiblePasswords[item.id] ? 'Hide' : 'Show'}
                          >
                            {visiblePasswords[item.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            onClick={() => handleCopy(item.password, 'Password', item.id)}
                            className="p-1.5 text-slate-500 hover:text-emerald-400 hover:bg-slate-800 rounded cursor-pointer"
                            title="Copy Password"
                          >
                            {copiedStates[`Password-${item.id}`] ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Clipboard className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Security Status Badge Column */}
                    <td className="p-4">
                      {(() => {
                        const strength = getPasswordStrength(item.password);
                        return (
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${strength.bg} ${strength.border} ${strength.text}`}>
                            {strength.label}
                          </span>
                        );
                      })()}
                    </td>

                    {/* Actions Column */}
                    <td className="p-4 text-right pr-6">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onEdit(item)}
                          className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors border border-transparent hover:border-indigo-500/15 cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete credentials for ${item.website}?`)) {
                              onDelete(item.id);
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/15 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default PasswordTable;

