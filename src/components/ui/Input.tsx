import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-4 py-2.5 border rounded-lg
          focus:outline-none focus:ring-2 transition-colors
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

