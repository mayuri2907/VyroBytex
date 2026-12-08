import React from 'react';
import { Home } from 'lucide-react';
import { ROUTES } from '../lib/routes';
import { Button } from '../components/ui/Button';
import { usePageSEO } from '../hooks/usePageSEO';

export const NotFoundPage: React.FC = () => {
  usePageSEO({
    title: '404: Page Not Found | Vyrobytex',
    description: 'The requested page could not be found on Vyrobytex.',
    robots: 'noindex, nofollow',
  });
  return (
    <div
      style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '7rem 1.5rem 5rem',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <div
        style={{
          maxWidth: 560,
          width: '100%',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-2xl)',
          padding: 'clamp(2rem, 5vw, 3rem)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--color-primary)',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          404 ERROR // PAGE NOT FOUND
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.25rem, 5vw, 3.25rem)',
            fontWeight: 800,
            letterSpacing: '-0.025em',
            color: 'var(--text-primary)',
            marginBottom: '1rem',
            lineHeight: 1.1,
          }}
        >
          Lost in Space.
        </h1>

        <p
          style={{
            fontSize: '1.0625rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            marginBottom: '2rem',
          }}
        >
          The page you are looking for doesn't exist, has been relocated, or is undergoing
          architectural refinements.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <Button
            to={ROUTES.HOME}
            variant="primary"
            size="md"
            icon={<Home size={18} />}
            iconPosition="left"
          >
            Return to Homepage
          </Button>

          <Button
            to={ROUTES.SERVICES}
            variant="secondary"
            size="md"
          >
            Explore Services
          </Button>
        </div>
      </div>
    </div>
  );
};
