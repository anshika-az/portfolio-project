import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  bordered?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', error, bordered = true, ...props }, ref) => {
    return (
      <div className="form-control w-full">
        <input
          ref={ref}
          className={`input ${bordered ? 'input-bordered' : ''} ${error ? 'input-error' : ''} ${className}`}
          {...props}
        />
        {error && (
          <label className="label">
            <span className="label-text-alt text-error">{error}</span>
          </label>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
