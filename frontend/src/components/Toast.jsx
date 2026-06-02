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
      border: 'border-emerald-500/25',
      glow: 'shadow-[0_0_25px_-5px_rgba(16,185,129,0.12)]',
      icon: <CheckCircle className="w-4.5 h-4.5 text-emerald-400" />,
      progress: 'bg-emerald-500',
    },
    error: {
      border: 'border-red-500/25',
      glow: 'shadow-[0_0_25px_-5px_rgba(239,68,68,0.12)]',
      icon: <XCircle className="w-4.5 h-4.5 text-red-400" />,
      progress: 'bg-red-500',
    },
    info: {
      border: 'border-indigo-500/25',
      glow: 'shadow-[0_0_25px_-5px_rgba(99,102,241,0.12)]',
      icon: <Info className="w-4.5 h-4.5 text-indigo-400" />,
      progress: 'bg-indigo-500',
    },
  }[type] || {
    border: 'border-slate-800',
    glow: 'shadow-lg',
    icon: <Info className="w-4.5 h-4.5 text-slate-400" />,
    progress: 'bg-slate-400',
  };

  return (
    <div
      className={`fixed bottom-6 right-6 flex flex-col min-w-[300px] max-w-[380px] rounded-xl border ${config.border} ${config.glow} bg-slate-900/90 backdrop-blur-md shadow-2xl z-50 overflow-hidden animate-slide-in-right`}
    >
      <div className="flex items-center justify-between p-4 gap-3">
        <div className="flex items-center gap-2.5">
          {config.icon}
          <p className="text-xs font-semibold text-slate-200 tracking-wide">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-500 hover:text-slate-355 transition-colors p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-3.5 h-3.5" />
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

