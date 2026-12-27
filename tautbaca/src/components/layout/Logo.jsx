import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ to = '/', size = 'md', className = '' }) {
  const iconBox = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-9 h-9 rounded-xl';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <Link to={to} className={`inline-flex items-center gap-2.5 group ${className}`}>
      <span
        className={`${iconBox} bg-orange-500 group-hover:bg-orange-600 transition-colors inline-flex items-center justify-center shadow-sm shrink-0`}
      >
        <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M5 8.5C5 7.4 5.9 6.5 7 6.5H12.5C14.43 6.5 16 8.07 16 10V25C16 23.62 14.88 22.5 13.5 22.5H7C5.9 22.5 5 21.6 5 20.5V8.5Z"
            fill="#FCF9F4"
          />
          <path
            d="M27 8.5C27 7.4 26.1 6.5 25 6.5H19.5C17.57 6.5 16 8.07 16 10V25C16 23.62 17.12 22.5 18.5 22.5H25C26.1 22.5 27 21.6 27 20.5V8.5Z"
            fill="#F7F1E8"
          />
          <path
            d="M9 12H12.5M9 16H13M19 12H23M19 16H23"
            stroke="#B85426"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`font-serif font-bold tracking-tight text-brown-900 ${textSize}`}>
        Taut<span className="text-orange-500">Baca</span>
      </span>
    </Link>
  );
}
