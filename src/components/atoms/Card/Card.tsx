import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  bordered?: boolean;
  compact?: boolean;
}

export const Card = ({
  children,
  className = '',
  bordered = true,
  compact = false,
}: CardProps) => {
  return (
    <div
      className={`card bg-base-100 shadow-xl ${bordered ? 'card-bordered' : ''} ${compact ? 'card-compact' : ''} ${className}`}
    >
      <div className="card-body">{children}</div>
    </div>
  );
};
