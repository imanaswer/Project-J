import { cn } from '@/lib/utils';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        // Base — matches reference exactly
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300',
        'rounded-button cursor-pointer select-none',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        // Variants
        variant === 'primary'   && 'bg-red-primary text-white-primary hover:bg-red-hover active:scale-95',
        variant === 'secondary' && 'bg-transparent border-2 border-grey-border text-white-primary hover:bg-grey-border active:scale-95',
        variant === 'white'     && 'bg-white-primary text-red-primary hover:bg-white border-2 border-white active:scale-95',
        // Sizes
        size === 'sm' && 'px-4 py-2 text-sm',
        size === 'md' && 'px-6 py-3 text-base',
        size === 'lg' && 'px-10 py-4 text-base',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
