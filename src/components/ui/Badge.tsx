import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'orange' | 'outline' | 'concept';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  if (variant === 'orange') {
    return <span className={`glass-pill-orange ${className}`}>{children}</span>;
  }

  if (variant === 'concept') {
    return (
      <span
        className={`glass-pill ${className}`}
        style={{
          border: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface)',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-mono)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          fontSize: '0.75rem',
          fontWeight: 600,
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            backgroundColor: 'var(--color-primary)',
            display: 'inline-block',
            flexShrink: 0,
          }}
        />
        {children}
      </span>
    );
  }

  return <span className={`glass-pill ${className}`}>{children}</span>;
};
