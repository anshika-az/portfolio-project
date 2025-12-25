import { ReactNode } from 'react';

interface IconProps {
  children: ReactNode;
  className?: string;
}

export const Icon = ({ children, className = '' }: IconProps) => {
  return <span className={`inline-flex items-center justify-center ${className}`}>{children}</span>;
};
