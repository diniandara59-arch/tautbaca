import React from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-orange-500 text-cream-50 border border-transparent hover:bg-orange-600 active:bg-orange-700 focus-visible:ring-0 focus-visible:shadow-focus-orange disabled:bg-cream-200 disabled:text-brown-300 disabled:border-cream-300',
  secondary:
    'bg-brown-900 text-cream-50 border border-transparent hover:bg-brown-700 active:bg-brown-800 focus-visible:ring-0 focus-visible:shadow-focus-orange disabled:bg-cream-200 disabled:text-brown-300 disabled:border-cream-300',
  outline:
    'bg-white text-brown-800 border border-cream-400 hover:bg-cream-100 hover:border-brown-400 active:bg-cream-200 focus-visible:border-orange-500 focus-visible:shadow-focus-orange disabled:bg-cream-50 disabled:text-brown-300 disabled:border-cream-300',
  ghost:
    'bg-transparent text-brown-700 border border-transparent hover:bg-cream-200 hover:text-brown-900 active:bg-cream-300 focus-visible:shadow-focus-orange disabled:text-brown-300 disabled:bg-transparent',
};

const FORCED_STATE_CLASSES = {
  primary: {
    hover: '!bg-orange-600',
    pressed: '!bg-orange-700 scale-[0.98]',
    focused: '!shadow-focus-orange !bg-orange-500',
  },
  secondary: {
    hover: '!bg-brown-700',
    pressed: '!bg-brown-800 scale-[0.98]',
    focused: '!shadow-focus-orange !bg-brown-900',
  },
  outline: {
    hover: '!bg-cream-100 !border-brown-400',
    pressed: '!bg-cream-200 scale-[0.98]',
    focused: '!border-orange-500 !shadow-focus-orange',
  },
  ghost: {
    hover: '!bg-cream-200 !text-brown-900',
    pressed: '!bg-cream-300 scale-[0.98]',
    focused: '!shadow-focus-orange',
  },
};

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2.5',
};

/**
 * Reusable TautBaca Button
 * Variants: 'primary' | 'secondary' | 'outline' | 'ghost'
 * Sizes: 'sm' | 'md' | 'lg'
 * States: default, hover, pressed, focused, disabled (supports forced `visualState`)
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  visualState = 'default',
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const isDisabled = disabled || visualState === 'disabled';
  const variantKey = VARIANT_CLASSES[variant] ? variant : 'primary';
  const sizeKey = SIZE_CLASSES[size] ? size : 'md';
  const forcedClass =
    !isDisabled && visualState !== 'default'
      ? FORCED_STATE_CLASSES[variantKey]?.[visualState] || ''
      : '';

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={[
        'inline-flex items-center justify-center font-sans font-semibold whitespace-nowrap transition-all duration-150 outline-none select-none',
        'active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100',
        VARIANT_CLASSES[variantKey],
        SIZE_CLASSES[sizeKey],
        forcedClass,
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {leftIcon && <span className="shrink-0 inline-flex">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="shrink-0 inline-flex">{rightIcon}</span>}
    </button>
  );
}
