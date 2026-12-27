import React from 'react';

const SIZES = {
  xs: 'w-7 h-7 text-[11px]',
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-lg',
  xl: 'w-20 h-20 text-2xl',
};

export default function Avatar({
  initials = 'TB',
  name = '',
  color = '#B85426',
  textColor = '#FCF9F4',
  size = 'md',
  ring = false,
  className = '',
}) {
  const display =
    initials ||
    name
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <div
      aria-label={name || display}
      style={{ backgroundColor: color, color: textColor }}
      className={[
        'shrink-0 inline-flex items-center justify-center rounded-full font-sans font-bold tracking-tight select-none relative overflow-hidden',
        ring ? 'ring-2 ring-cream-50 outline outline-2 outline-orange-500/40' : '',
        SIZES[size] || SIZES.md,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-white/15 to-black/15 pointer-events-none"
      />
      <span className="relative z-10">{display}</span>
    </div>
  );
}
