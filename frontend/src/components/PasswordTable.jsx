import React, { useState } from 'react';
import { Search, Clipboard, Check, Trash2, Edit, Eye, EyeOff, ExternalLink, ShieldAlert } from 'lucide-react';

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
    return { label: 'Weak', text: 'text-red-400', border: 'border-red-500/20', bg: 'bg-red-500/10' };
  } else if (score <= 4) {
    return { label: 'Fair', text: 'text-amber-400', border: 'border-amber-500/20', bg: 'bg-amber-500/10' };
  } else if (score <= 5) {
    return { label: 'Good', text: 'text-indigo-400', border: 'border-indigo-500/20', bg: 'bg-indigo-500/10' };
  } else {
    return { label: 'Strong', text: 'text-emerald-400', border: 'border-emerald-500/20', bg: 'bg-emerald-500/10' };
  }
};

const PasswordTable = ({
  passwords,
  onEdit,
  onDelete,
  onShowToast,
  searchQuery,
  onSearchChange,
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

  // Extract clean domain for favicon fetching
  const getDomain = (url) => {
    try {
      let domain = url;
      // Strip http/https
      if (domain.includes('://')) {
        domain = domain.split('://')[1];
      }
      // Strip path/query parameters
      domain = domain.split('/')[0];
      // Strip www.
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

  return (
    <div className="glass-panel rounded-2xl border border-slate-800 shadow-xl overflow-hidden max-w-6xl mx-auto">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center p-6 border-b border-slate-800/80 gap-4">
        <div>
          <h3 className="text-lg font-bold text-white">Stored Credentials</h3>
          <p className="text-xs text-slate-400">Manage and copy your saved credentials securely.</p>
        </div>
        
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search accounts..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full glass-input pl-9 pr-4 py-2 rounded-xl text-sm"
          />
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        {passwords.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500">
            <ShieldAlert className="w-12 h-12 text-slate-700 mb-3 animate-pulse-slow" />
            <h4 className="text-base font-semibold text-slate-400">No Credentials Stored</h4>
            <p className="text-xs max-w-sm mt-1">Add your first password using the form above to get started.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/40 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase select-none">
                <th className="p-4 pl-6">Website</th>
                <th className="p-4">Username / Email</th>
                <th className="p-4">Password</th>
                <th className="p-4">Security</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-sm">
              {passwords.map((item) => {
                const favicon = getFaviconUrl(item.website);
                const cleanDomain = getDomain(item.website);

                return (
                  <tr key={item.id} className="hover:bg-slate-900/10 transition-colors">
                    {/* Website Column */}
                    <td className="p-4 pl-6 max-w-[240px]">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                          {favicon ? (
                            <img
                              src={favicon}
                              alt=""
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                              className="w-4 h-4 object-contain"
                            />
                          ) : (
                            <span className="text-xs font-bold text-slate-500 font-mono">
                              {item.website.charAt(0).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-col truncate">
                          <span className="font-semibold text-slate-200 truncate">{item.website}</span>
                          {cleanDomain && (
                            <a
                              href={formatWebsiteUrl(item.website)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-slate-500 hover:text-emerald-400 transition-colors flex items-center gap-0.5 mt-0.5 truncate"
                            >
                              Visit site
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Username Column */}
                    <td className="p-4 max-w-[200px] group">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-300 font-mono truncate">{item.username}</span>
                        <button
                          onClick={() => handleCopy(item.username, 'Username', item.id)}
                          className="p-1 text-slate-500 hover:text-indigo-400 hover:bg-slate-900 rounded opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all flex-shrink-0 text-slate-500 bg-transparent border-0 cursor-pointer"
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
                    <td className="p-4 group">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-300 font-mono font-bold tracking-widest">
                          {visiblePasswords[item.id] ? (
                            <span className="font-normal tracking-normal select-all">{item.password}</span>
                          ) : (
                            '••••••••••••'
                          )}
                        </span>
                        
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-all">
                          <button
                            onClick={() => toggleVisibility(item.id)}
                            className="p-1 text-slate-500 hover:text-slate-200 hover:bg-slate-900 rounded bg-transparent border-0 cursor-pointer"
                            title={visiblePasswords[item.id] ? 'Hide' : 'Show'}
                          >
                            {visiblePasswords[item.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            onClick={() => handleCopy(item.password, 'Password', item.id)}
                            className="p-1 text-slate-500 hover:text-emerald-400 hover:bg-slate-900 rounded bg-transparent border-0 cursor-pointer"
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
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${strength.bg} ${strength.border} ${strength.text}`}>
                            {strength.label}
                          </span>
                        );
                      })()}
                    </td>

                    {/* Actions Column */}
                    <td className="p-4 text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onEdit(item)}
                          className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors border border-transparent hover:border-indigo-500/20 bg-transparent cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete credentials for ${item.website}?`)) {
                              onDelete(item.id);
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/20 bg-transparent cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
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
