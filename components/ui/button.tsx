import * as React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
  asChild?: boolean;
  children: React.ReactNode;
};

export function Button({ variant = 'primary', className, asChild = false, children, ...props }: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition duration-300 ease-out';
  const variantClasses =
    variant === 'primary'
      ? 'bg-sky-600 text-white shadow-sm hover:bg-sky-700'
      : 'border border-stone-300 bg-white/80 text-stone-700 hover:border-stone-400 hover:bg-white';

  if (asChild && React.isValidElement(children)) {
    const childProps = children.props as { className?: string };
    return React.cloneElement(children, {
      className: [baseClasses, variantClasses, className, childProps.className].filter(Boolean).join(' '),
    } as React.HTMLAttributes<HTMLElement>);
  }

  return (
    <button className={[baseClasses, variantClasses, className].filter(Boolean).join(' ')} {...props}>
      {children}
    </button>
  );
}
