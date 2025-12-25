import { TextareaHTMLAttributes, forwardRef } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  bordered?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', error, bordered = true, ...props }, ref) => {
    return (
      <div className="form-control w-full">
        <textarea
          ref={ref}
          className={`textarea ${bordered ? 'textarea-bordered' : ''} ${error ? 'textarea-error' : ''} ${className}`}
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

Textarea.displayName = 'Textarea';
