import React from 'react';

function renderMotif(motif, accent, secondary) {
  switch (motif) {
    case 'waves':
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-55" fill="none">
          <path d="M-10 35C15 15 40 55 65 35C90 15 110 45 130 30" stroke={accent} strokeWidth="2.5" />
          <path d="M-10 50C15 30 40 70 65 50C90 30 110 60 130 45" stroke={secondary} strokeWidth="2.5" />
          <path d="M-10 65C15 45 40 85 65 65C90 45 110 75 130 60" stroke={accent} strokeWidth="1.5" opacity="0.6" />
        </svg>
      );
    case 'dots':
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-75" fill="none">
          <circle cx="30" cy="40" r="18" fill={accent} opacity="0.22" />
          <circle cx="52" cy="40" r="12" fill={accent} opacity="0.45" />
          <circle cx="70" cy="40" r="7" fill={accent} opacity="0.75" />
          <circle cx="85" cy="40" r="4" fill={accent} />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-60" fill="none">
          <path d="M25 80V40C25 20.67 40.67 5 60 5C79.33 5 95 20.67 95 40V80" stroke={accent} strokeWidth="2" />
          <path d="M38 80V44C38 31.85 47.85 22 60 22C72.15 22 82 31.85 82 44V80" stroke={secondary} strokeWidth="2" />
          <circle cx="60" cy="42" r="5" fill={accent} />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-65" fill="none">
          <rect x="44" y="14" width="32" height="32" transform="rotate(45 60 30)" stroke={accent} strokeWidth="2" />
          <rect x="49" y="19" width="22" height="22" transform="rotate(45 60 30)" stroke={secondary} strokeWidth="2" />
          <circle cx="60" cy="30" r="4" fill={accent} />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-55" fill="none">
          <rect x="18" y="12" width="84" height="56" stroke={accent} strokeWidth="1.5" />
          <rect x="26" y="20" width="68" height="40" stroke={secondary} strokeWidth="1.5" />
          <path d="M48 40H72" stroke={accent} strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-60" fill="none">
          <line x1="16" y1="22" x2="104" y2="22" stroke={accent} strokeWidth="2" />
          <line x1="26" y1="36" x2="94" y2="36" stroke={secondary} strokeWidth="2" />
          <line x1="36" y1="50" x2="84" y2="50" stroke={accent} strokeWidth="1.5" />
          <circle cx="60" cy="64" r="3.5" fill={accent} />
        </svg>
      );
  }
}

const SIZE_CLASSES = {
  xs: { box: 'w-10 h-14 rounded-md', title: 'text-[7px] leading-tight', author: 'hidden', pad: 'p-1.5' },
  sm: { box: 'w-16 h-24 rounded-lg', title: 'text-[9px] leading-tight', author: 'text-[7px]', pad: 'p-2' },
  md: { box: 'w-28 h-40 rounded-xl', title: 'text-xs leading-snug', author: 'text-[9px]', pad: 'p-3' },
  lg: { box: 'w-36 h-52 rounded-xl', title: 'text-sm leading-snug', author: 'text-[10px]', pad: 'p-4' },
  fill: { box: 'w-full aspect-[2/3] rounded-xl', title: 'text-base leading-snug', author: 'text-xs', pad: 'p-4' },
};

export default function BookCover({ book, size = 'md', className = '' }) {
  if (!book) return null;
  const theme = book.coverTheme || {
    bg: '#483424',
    accent: '#EFC2A4',
    secondary: '#775E48',
    text: '#FCF9F4',
    motif: 'lines',
  };
  const cfg = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <div
      style={{ backgroundColor: theme.bg, color: theme.text }}
      className={`relative shrink-0 overflow-hidden shadow-paper flex flex-col justify-between select-none ${cfg.box} ${cfg.pad} ${className}`}
    >
      {/* Book spine crease */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/25 via-white/10 to-transparent pointer-events-none"
      />
      {/* Top rule */}
      <div className="relative z-10 flex items-center justify-between gap-1">
        <span
          style={{ backgroundColor: theme.accent }}
          className="block h-[2px] w-5 rounded-full opacity-80"
        />
        {size !== 'xs' && size !== 'sm' && (
          <span className="text-[8px] font-sans uppercase tracking-[0.14em] opacity-75">
            {book.year}
          </span>
        )}
      </div>

      {/* Title & Motif */}
      <div className="relative z-10 my-auto py-1">
        <p className={`font-serif font-semibold tracking-tight line-clamp-3 ${cfg.title}`}>
          {book.title}
        </p>
        {size !== 'xs' && (
          <div className={size === 'sm' ? 'h-5 mt-1' : 'h-12 mt-2'}>
            {renderMotif(theme.motif, theme.accent, theme.secondary)}
          </div>
        )}
      </div>

      {/* Author */}
      {size !== 'xs' && (
        <p className={`relative z-10 font-sans uppercase tracking-[0.08em] opacity-85 truncate ${cfg.author}`}>
          {book.author}
        </p>
      )}
    </div>
  );
}
