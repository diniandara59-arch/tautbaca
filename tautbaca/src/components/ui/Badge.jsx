import React from 'react';

const TONES = {
  neutral: 'bg-cream-200 text-brown-700 border-cream-300',
  orange: 'bg-orange-50 text-orange-700 border-orange-200',
  espresso: 'bg-brown-900 text-cream-50 border-brown-900',
  success: 'bg-semantic-success-bg text-semantic-success border-semantic-success/20',
  warning: 'bg-semantic-warning-bg text-semantic-warning border-semantic-warning/25',
  error: 'bg-semantic-error-bg text-semantic-error border-semantic-error/25',
  info: 'bg-semantic-info-bg text-semantic-info border-semantic-info/25',
};

export default function Badge({
  children,
  tone = 'neutral',
  icon,
  className = '',
  size = 'sm',
}) {
  const sizeClass = size === 'xs' ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-semibold whitespace-nowrap ${
        TONES[tone] || TONES.neutral
      } ${sizeClass} ${className}`}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {children}
    </span>
  );
}
