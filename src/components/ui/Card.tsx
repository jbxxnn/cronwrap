import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  headerAction?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, children, className = '', headerAction }) => {
  // Default to rounded-lg if no rounded class is provided
  const hasRounded = /rounded/.test(className);
  const defaultRounded = hasRounded ? '' : 'rounded-lg';
  
  return (
    <div className={`border ${defaultRounded} shadow-sm p-6 ${className}`} style={{ 
      backgroundColor: 'var(--card)', 
      borderColor: 'var(--border)',
      color: 'var(--card-foreground)'
    }}>
      {title && (
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold" style={{ color: 'var(--card-foreground)' }}>{title}</h3>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      {children}
    </div>
  );
};

