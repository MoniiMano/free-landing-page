import Link from 'next/link';
import { forwardRef } from 'react';

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  [key: string]: unknown;
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(
  { children, href, variant = 'primary', className = '', ...props },
  ref,
) {
  const base = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';
  const variants = {
    primary: 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-400',
    secondary: 'border border-white/10 bg-white/10 text-slate-100 backdrop-blur hover:bg-white/20',
    ghost: 'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white',
  };

  if (href) {
    return (
      <Link href={href} className={`${base} ${variants[variant]} ${className}`} ref={ref as React.Ref<HTMLAnchorElement>}>
        {children}
      </Link>
    );
  }

  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
});
