import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

function resolveFieldClasses({ state, disabled, hasValue }) {
  if (disabled || state === 'disabled') {
    return 'bg-cream-100 border-cream-300 text-brown-300 cursor-not-allowed placeholder:text-brown-300';
  }
  if (state === 'error') {
    return 'bg-white border-semantic-error text-brown-900 shadow-focus-error placeholder:text-brown-400';
  }
  if (state === 'success') {
    return 'bg-white border-semantic-success text-brown-900 shadow-focus-success placeholder:text-brown-400';
  }
  if (state === 'focused') {
    return 'bg-white border-orange-500 text-brown-900 shadow-focus-orange placeholder:text-brown-400';
  }
  if (state === 'hover') {
    return 'bg-white border-cream-400 text-brown-900 placeholder:text-brown-400';
  }
  if (state === 'filled' || hasValue) {
    return 'bg-white border-cream-400 text-brown-900 hover:border-brown-400 focus:border-orange-500 focus:shadow-focus-orange placeholder:text-brown-400';
  }
  return 'bg-white border-cream-300 text-brown-800 hover:border-cream-400 focus:border-orange-500 focus:shadow-focus-orange placeholder:text-brown-400';
}

function resolveHelperClasses(state, disabled) {
  if (disabled || state === 'disabled') return 'text-brown-300';
  if (state === 'error') return 'text-semantic-error';
  if (state === 'success') return 'text-semantic-success';
  return 'text-brown-500';
}

/**
 * Reusable TautBaca Input Field
 * States: default | hover | focused | filled | error | success | disabled
 */
export function Input({
  label,
  helperText,
  error,
  success,
  state,
  leftIcon,
  rightIcon,
  disabled = false,
  id,
  className = '',
  containerClassName = '',
  value,
  ...props
}) {
  const effectiveState = disabled
    ? 'disabled'
    : error
      ? 'error'
      : success
        ? 'success'
        : state || 'default';
  const hasValue = value !== undefined && String(value).length > 0;
  const fieldId = id || (label ? `tb-input-${label.toLowerCase().replace(/[^a-z0-9]/g, '-')}` : undefined);
  const message = error || success || helperText;

  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label
          htmlFor={fieldId}
          className={`block text-xs font-semibold tracking-wide mb-1.5 ${
            disabled || effectiveState === 'disabled' ? 'text-brown-300' : 'text-brown-700'
          }`}
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className={`absolute left-3.5 inline-flex pointer-events-none ${
              disabled || effectiveState === 'disabled' ? 'text-brown-300' : 'text-brown-400'
            }`}
          >
            {leftIcon}
          </span>
        )}
        <input
          id={fieldId}
          disabled={disabled || effectiveState === 'disabled'}
          value={value}
          className={[
            'w-full h-11 rounded-xl border font-sans text-sm outline-none transition-all duration-150',
            leftIcon ? 'pl-10' : 'pl-3.5',
            rightIcon || effectiveState === 'error' || effectiveState === 'success'
              ? 'pr-10'
              : 'pr-3.5',
            resolveFieldClasses({ state: effectiveState, disabled, hasValue }),
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
        {(rightIcon || effectiveState === 'error' || effectiveState === 'success') && (
          <span className="absolute right-3.5 inline-flex items-center">
            {rightIcon ? (
              rightIcon
            ) : effectiveState === 'error' ? (
              <AlertCircle className="w-4 h-4 text-semantic-error" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-semantic-success" />
            )}
          </span>
        )}
      </div>
      {message && (
        <p className={`mt-1.5 text-xs leading-snug ${resolveHelperClasses(effectiveState, disabled)}`}>
          {message}
        </p>
      )}
    </div>
  );
}

/**
 * Reusable TautBaca Textarea
 * States: default | hover | focused | filled | error | success | disabled
 */
export function Textarea({
  label,
  helperText,
  error,
  success,
  state,
  disabled = false,
  id,
  rows = 4,
  className = '',
  containerClassName = '',
  value,
  ...props
}) {
  const effectiveState = disabled
    ? 'disabled'
    : error
      ? 'error'
      : success
        ? 'success'
        : state || 'default';
  const hasValue = value !== undefined && String(value).length > 0;
  const fieldId = id || (label ? `tb-textarea-${label.toLowerCase().replace(/[^a-z0-9]/g, '-')}` : undefined);
  const message = error || success || helperText;

  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label
          htmlFor={fieldId}
          className={`block text-xs font-semibold tracking-wide mb-1.5 ${
            disabled || effectiveState === 'disabled' ? 'text-brown-300' : 'text-brown-700'
          }`}
        >
          {label}
        </label>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        disabled={disabled || effectiveState === 'disabled'}
        value={value}
        className={[
          'w-full px-3.5 py-3 rounded-xl border font-sans text-sm leading-relaxed outline-none transition-all duration-150 resize-y',
          resolveFieldClasses({ state: effectiveState, disabled, hasValue }),
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {message && (
        <p className={`mt-1.5 text-xs leading-snug ${resolveHelperClasses(effectiveState, disabled)}`}>
          {message}
        </p>
      )}
    </div>
  );
}

export default Input;
