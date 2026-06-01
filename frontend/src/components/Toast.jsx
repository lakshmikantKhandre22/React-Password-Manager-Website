import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const config = {
    success: {
      bg: 'rgba(16, 185, 129, 0.1)',
      border: 'border-emerald-500/30',
      icon: <CheckCircle className="w-5 h-5 text-emerald-400" />,
      progress: 'bg-emerald-500',
    },
    error: {
      bg: 'rgba(239, 68, 68, 0.1)',
      border: 'border-red-500/30',
      icon: <XCircle className="w-5 h-5 text-red-400" />,
      progress: 'bg-red-500',
    },
    info: {
      bg: 'rgba(99, 102, 241, 0.1)',
      border: 'border-indigo-500/30',
      icon: <Info className="w-5 h-5 text-indigo-400" />,
      progress: 'bg-indigo-500',
    },
  }[type] || {
    bg: 'rgba(30, 41, 59, 0.4)',
    border: 'border-slate-500/30',
    icon: <Info className="w-5 h-5 text-slate-400" />,
    progress: 'bg-slate-400',
  };

  return (
    <div
      style={{ backgroundColor: config.bg }}
      className={`fixed bottom-6 right-6 flex flex-col min-w-[320px] max-w-[400px] rounded-xl border ${config.border} backdrop-blur-md shadow-2xl z-50 overflow-hidden animate-slide-in-right`}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          {config.icon}
          <p className="text-sm font-medium text-slate-200">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-200 transition-colors p-1 rounded-lg hover:bg-white/5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {/* Animated duration progress bar */}
      <div className="w-full h-1 bg-slate-950/20">
        <div
          className={`h-full ${config.progress} rounded-full`}
          style={{
            animation: `shrinkWidth ${duration}ms linear forwards`
          }}
        />
      </div>

      <style>{`
        @keyframes shrinkWidth {
          from { width: 100%; }
          to { width: 0%; }
        }
        
        .animate-slide-in-right {
          animation: slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes slideInRight {
          from {
            transform: translateX(110%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Toast;
