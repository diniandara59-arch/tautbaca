import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-lg',
  showClose = true,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-brown-900/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className={`relative w-full ${maxWidth} max-h-[92vh] overflow-y-auto bg-white border border-cream-300 rounded-t-3xl sm:rounded-3xl shadow-paper-lg animate-pop-in`}
      >
        {(title || showClose) && (
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-6 pt-5 pb-4 bg-white/95 backdrop-blur border-b border-cream-200">
            <div>
              {title && (
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-brown-900">
                  {title}
                </h3>
              )}
              {subtitle && <p className="text-xs sm:text-sm text-brown-500 mt-0.5">{subtitle}</p>}
            </div>
            {showClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="shrink-0 w-9 h-9 rounded-full inline-flex items-center justify-center text-brown-500 hover:bg-cream-200 hover:text-brown-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}
        <div className="px-5 sm:px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
