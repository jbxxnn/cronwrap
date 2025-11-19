import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  helperText,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--foreground)' }}>
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full px-4 py-2.5 border rounded-lg
          focus:outline-none focus:ring-2 transition-colors resize-none
          ${className}
        `}
        style={{
          backgroundColor: error ? 'var(--destructive-foreground)' : 'var(--input)',
          borderColor: error ? 'var(--destructive)' : 'var(--border)',
          '--tw-ring-color': 'var(--ring)',
        } as React.CSSProperties}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm" style={{ color: 'var(--destructive)' }}>{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-sm" style={{ color: 'var(--muted-foreground)' }}>{helperText}</p>
      )}
    </div>
  );
};

