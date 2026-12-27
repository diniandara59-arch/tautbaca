import React from 'react';
import Button from './Button';

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`bg-cream-100 border border-dashed border-cream-400 rounded-2xl px-6 py-12 text-center flex flex-col items-center justify-center ${className}`}
    >
      {icon && (
        <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 inline-flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h4 className="font-serif text-lg font-semibold text-brown-900">{title}</h4>
      {description && (
        <p className="text-sm text-brown-500 mt-1.5 max-w-sm leading-relaxed">{description}</p>
      )}
      {actionLabel && onAction && (
        <Button variant="primary" size="md" className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
