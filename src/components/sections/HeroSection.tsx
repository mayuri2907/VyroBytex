import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ROUTES } from '../../lib/routes';
import { BRAND } from '../../data/content';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useCursor } from '../../hooks/useCursor';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './HeroSection.css';

const STUDIO_PILLARS = [
  {
    title: 'Bespoke Architecture',
    detail: 'Custom engineering without generic templates',
  },
  {
    title: 'High Performance',
    detail: 'Optimized for speed, SEO & accessibility',
  },
  {
    title: 'Practical AI',
    detail: 'Automated workflows tailored to your business',
  },
  {
    title: 'Direct Partnership',
    detail: 'Collaborate directly with founder Navin Chaudhary',
  },
] as const;

export const HeroSection: React.FC = () => {
  const { setCursorMode, resetCursor } = useCursor();
  const heroRef = useScrollReveal({ yOffset: 18, duration: 0.65 });

  return (
    <section ref={heroRef} className="hero-section" aria-label="Hero Introduction">
      <div className="container">
        <div className="hero-layout-grid">
          {/* Left Editorial Hero Column */}
          <div className="hero-content">
            <div className="hero-meta-row" data-gsap="fade-up">
              <Badge variant="concept">
                <span className="pulse-dot" style={{ width: 6, height: 6 }} />
                {BRAND.availability}
              </Badge>

              <span className="hero-founder-badge">
                Founded by <strong>{BRAND.founder}</strong>
              </span>
            </div>

            <h1 className="hero-headline" data-gsap="fade-up">
              Digital Experiences.
              <br />
              Built to Move{' '}
              <span className="creative-highlight-pill">
                Business Forward.
              </span>
            </h1>

            <p className="hero-subheadline" data-gsap="fade-up">
              {BRAND.subheadline}
            </p>

            <div className="hero-actions-row" data-gsap="fade-up">
              <Button
                to={ROUTES.WORK}
                variant="primary"
                size="lg"
                icon={<ArrowUpRight size={18} />}
                iconPosition="up-right"
              >
                Explore Our Work
              </Button>

              <Button
                to={ROUTES.CONTACT}
                variant="secondary"
                size="lg"
              >
                Start a Project
              </Button>
            </div>

            <div className="hero-pills-row" data-gsap="fade-up">
              <span className="hero-pill-label">Capabilities</span>
              <span
                className="hero-pill-item"
                onMouseEnter={() => setCursorMode('pointer')}
                onMouseLeave={resetCursor}
              >
                Website Development
              </span>
              <span
                className="hero-pill-item"
                onMouseEnter={() => setCursorMode('pointer')}
                onMouseLeave={resetCursor}
              >
                E-commerce Solutions
              </span>
              <span
                className="hero-pill-item"
                onMouseEnter={() => setCursorMode('pointer')}
                onMouseLeave={resetCursor}
              >
                Software Development
              </span>
              <span
                className="hero-pill-item"
                onMouseEnter={() => setCursorMode('pointer')}
                onMouseLeave={resetCursor}
              >
                AI Solutions
              </span>
              <span
                className="hero-pill-item"
                onMouseEnter={() => setCursorMode('pointer')}
                onMouseLeave={resetCursor}
              >
                Website Maintenance
              </span>
            </div>
          </div>

          {/* Right Studio Snapshot Card (Stitch Studio Snapshot Pattern) */}
          <aside className="hero-snapshot-card" data-gsap="fade-up" aria-label="Studio Engineering Standards">
            <div className="hero-snapshot-header">
              <span className="hero-snapshot-eyebrow">STUDIO STANDARDS</span>
              <span className="hero-snapshot-dot" aria-hidden="true" />
            </div>

            <div className="hero-metrics-strip" data-gsap-stagger="metrics">
              {STUDIO_PILLARS.map((item) => (
                <div key={item.title} className="hero-metric-item">
                  <div className="hero-metric-title-row">
                    <CheckCircle2 size={16} className="hero-metric-icon" aria-hidden="true" />
                    <div className="hero-metric-title">{item.title}</div>
                  </div>
                  <div className="hero-metric-label">{item.detail}</div>
                </div>
              ))}
            </div>

            <div className="hero-snapshot-footer">
              <span className="hero-snapshot-location">{BRAND.location}</span>
              <span className="hero-snapshot-reply">24–48 hr reply</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
