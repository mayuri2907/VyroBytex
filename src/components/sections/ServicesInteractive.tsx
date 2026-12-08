import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, Layers } from 'lucide-react';
import { SERVICES } from '../../data/content';
import { ROUTES } from '../../lib/routes';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { useCursor } from '../../hooks/useCursor';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './ServicesInteractive.css';

function getServiceDetailPath(id: string): string {
  switch (id) {
    case 'web-development':
      return ROUTES.SERVICES_WEB;
    case 'software-dev':
      return ROUTES.SERVICES_SOFTWARE;
    case 'ecommerce':
      return ROUTES.SERVICES_ECOMMERCE;
    case 'ai-solutions':
      return ROUTES.SERVICES_AI;
    default:
      return `${ROUTES.SERVICES}#${id}`;
  }
}

export const ServicesInteractive: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal({ triggerRef: sectionRef });

  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });
  const { setCursorMode, resetCursor } = useCursor();
  const previewRef = useRef<HTMLDivElement>(null);

  const activeService = SERVICES.find((s) => s.id === activeServiceId);

  // Smooth floating preview position calculation on desktop with viewport boundaries
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;

      const previewWidth = 320;
      const previewHeight = 200;

      const shouldFlipLeft = e.clientX > window.innerWidth - (previewWidth + 40);
      const offsetX = shouldFlipLeft ? -previewWidth - 20 : 40;
      const offsetY = -previewHeight * 0.5;

      const x = Math.max(20, Math.min(e.clientX + offsetX, window.innerWidth - previewWidth - 20));
      const y = Math.max(80, Math.min(e.clientY + offsetY, window.innerHeight - previewHeight - 20));

      setPreviewPos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const toggleAccordion = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="services-section"
      className="services-section section-padding"
      aria-label="Services and Solutions"
    >
      <div className="container">
        <div className="services-split-layout">
          {/* Left Sticky Header Column (Stitch Services 4/8 Split) */}
          <div className="services-intro-col" data-gsap="fade-up">
            <SectionHeading
              label="Capabilities"
              title={
                <>
                  Engineered for Impact. <br />
                  <span className="outlined-text">Tailored for Scale.</span>
                </>
              }
              subtitle="We combine contemporary design sensibilities with robust technical execution to solve real business challenges."
            />

            <div className="services-overview-cta">
              <Button
                to={ROUTES.SERVICES}
                variant="secondary"
                size="md"
                icon={<ArrowUpRight size={16} />}
                iconPosition="up-right"
              >
                View Complete Services Overview
              </Button>
            </div>
          </div>

          {/* Right 2-Column Elevated Service Cards Grid */}
          <div className="services-cards-grid" data-gsap-stagger="service-card">
            {SERVICES.map((service) => {
              const isExpanded = expandedId === service.id;
              const isHovered = activeServiceId === service.id;

              return (
                <article
                  key={service.id}
                  className={`service-card-elevated ${isHovered ? 'hovered' : ''} ${isExpanded ? 'is-expanded' : ''}`}
                  onMouseEnter={() => {
                    setActiveServiceId(service.id);
                    setCursorMode('explore', 'EXPLORE');
                  }}
                  onMouseLeave={() => {
                    setActiveServiceId(null);
                    resetCursor();
                  }}
                >
                  <div className="service-card-top">
                    <div className="service-card-meta">
                      <span className="service-card-eyebrow">
                        {service.number} / {service.tag}
                      </span>
                    </div>

                    <h3 className="service-card-title">{service.title}</h3>
                    <p className="service-card-desc">{service.shortDescription}</p>

                    <div className="service-card-chips">
                      {service.offerings.slice(0, 2).map((offering) => (
                        <span key={offering} className="service-card-chip">
                          {offering}
                        </span>
                      ))}
                      {service.offerings.length > 2 && (
                        <span className="service-card-chip-more">
                          +{service.offerings.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Interactive Accordion Toggle */}
                  <div className="service-card-actions">
                    <button
                      type="button"
                      className={`service-toggle-btn ${isExpanded ? 'expanded' : ''}`}
                      onClick={() => toggleAccordion(service.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`service-details-${service.id}`}
                    >
                      <span className="service-toggle-label">
                        <Layers size={15} className="service-toggle-icon" aria-hidden="true" />
                        <span>{isExpanded ? 'Hide Scope & Deliverables' : 'View Scope & Deliverables'}</span>
                      </span>
                      <ChevronDown
                        size={16}
                        className={`service-chevron ${isExpanded ? 'rotated' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Expandable Scope & Deliverables Panel */}
                  <div
                    id={`service-details-${service.id}`}
                    className={`service-drawer ${isExpanded ? 'open' : ''}`}
                    aria-hidden={!isExpanded}
                  >
                    <div className="service-drawer-inner">
                      <p className="service-drawer-full-desc">{service.fullDescription}</p>

                      <div className="service-drawer-block">
                        <div className="service-drawer-subheading">Core Offerings</div>
                        <div className="service-card-chips">
                          {service.offerings.map((offering) => (
                            <span key={offering} className="service-card-chip">
                              {offering}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="service-drawer-deliverables">
                        <div className="service-drawer-subheading">Key Deliverables</div>
                        <ul className="service-deliv-list">
                          {service.deliverables.map((item) => (
                            <li key={item} className="service-deliv-item">
                              <CheckCircle2
                                size={14}
                                className="service-deliv-icon"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="service-drawer-cta">
                        <Button
                          to={getServiceDetailPath(service.id)}
                          variant="primary"
                          size="sm"
                          icon={<ArrowUpRight size={14} />}
                          iconPosition="up-right"
                          style={{ width: '100%' }}
                        >
                          Explore Complete Scope
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Image Preview on Hover (Desktop Only) */}
      <div
        ref={previewRef}
        className={`floating-service-preview ${activeService ? 'active' : ''}`}
        style={{
          left: `${previewPos.x}px`,
          top: `${previewPos.y}px`,
        }}
        aria-hidden="true"
      >
        {activeService && activeService.previewImage && (
          <img
            src={activeService.previewImage}
            alt={activeService.title}
            loading="lazy"
          />
        )}
      </div>
    </section>
  );
};
