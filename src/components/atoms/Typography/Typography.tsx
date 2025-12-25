import { ElementType, ReactNode } from 'react';

interface TypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'code';
  children: ReactNode;
  className?: string;
}

export const Typography = ({
  variant = 'p',
  children,
  className = '',
}: TypographyProps) => {
  const Component = variant === 'code' ? 'code' : (variant as ElementType);

  const baseClasses = {
    h1: 'text-4xl font-bold',
    h2: 'text-3xl font-bold',
    h3: 'text-2xl font-semibold',
    h4: 'text-xl font-semibold',
    p: 'text-base',
    span: 'text-sm',
    code: 'mockup-code bg-base-300 text-base-content p-2 rounded',
  };

  return (
    <Component className={`${baseClasses[variant]} ${className}`}>
      {children}
    </Component>
  );
};
