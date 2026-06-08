import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'soft' | 'ghost';
}

export default function ActionButton({
  children,
  variant = 'soft',
  className = '',
  type = 'button',
  ...props
}: ActionButtonProps) {
  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-glow disabled:shadow-none',
    soft: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
    ghost: 'bg-white/70 text-slate-700 border border-slate-200 hover:bg-slate-50',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
