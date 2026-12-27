import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const toneStyles = {
    success: 'bg-brown-900 text-cream-50 border-brown-700',
    info: 'bg-cream-100 text-brown-900 border-cream-400',
    error: 'bg-semantic-error text-white border-semantic-error',
  };

  const Icon =
    toast.tone === 'error' ? AlertCircle : toast.tone === 'info' ? Info : CheckCircle2;

  return (
    <div className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] px-4 w-full max-w-md pointer-events-none">
      <div
        role="status"
        className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl border shadow-paper-lg text-sm font-medium animate-fade-up ${
          toneStyles[toast.tone] || toneStyles.success
        }`}
      >
        <Icon
          className={`w-4 h-4 shrink-0 ${
            toast.tone === 'success'
              ? 'text-orange-200'
              : toast.tone === 'error'
                ? 'text-white'
                : 'text-orange-500'
          }`}
        />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
