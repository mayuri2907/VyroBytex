import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PROJECTS } from '../data/content';
import { ROUTES, getProjectDetailRoute } from '../lib/routes';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ContactCTA } from '../components/sections/ContactCTA';
import { useCursor } from '../hooks/useCursor';
import { usePageSEO } from '../hooks/usePageSEO';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { buildBreadcrumbSchema } from '../lib/seo';
import './WorkPage.css';

type FilterCategory = 'All' | 'E-commerce' | 'Software Development' | 'AI Solutions';

export const WorkPage: React.FC = () => {
  usePageSEO({
    title: 'Selected Work & Portfolio | Vyrobytex',
    description:
      'Explore Vyrobytex digital projects and production-grade concept architectures across e-commerce platforms, custom software tools, and AI solutions.',
    canonicalPath: '/work',
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Work', url: '/work' },
    ]),
  });
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const { setCursorMode, resetCursor } = useCursor();

  const heroRef = useScrollReveal({ yOffset: 20 });
  const gridSectionRef = useScrollReveal();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="work-page">
      {/* Header */}
      <section ref={heroRef} className="services-page-hero">
        <div className="container">
          <div data-gsap="fade-up">
            <Badge variant="concept">
              Selected Work &amp; Concept Showcases
            </Badge>

            <h1 className="page-hero-title">
              Digital Craftsmanship. <br />
              <span className="outlined-text">Tested in Production.</span>
            </h1>

            <p className="work-hero-lead">
              Explore our curated digital projects and high-fidelity concept architectures. Each build
              demonstrates our standard for visual art direction, micro-interactions, responsive
              layouts, and clean engineering.
            </p>
          </div>
        </div>
      </section>

      {/* Main Portfolio Grid */}
      <section ref={gridSectionRef} className="section-padding">
        <div className="container">
          {/* Integrity Note */}
          <div className="work-disclaimer-box" data-gsap="fade-up">
            <ShieldCheck size={20} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <p className="work-disclaimer-text">
              <strong>Honest Portfolio Standard:</strong>{' '}
              All featured items are genuine design architectures or clearly identified concept showcases
              engineered by Vyrobytex to demonstrate specific technical capabilities, interaction design, and
              code quality.
            </p>
          </div>

          {/* Category Filter */}
          <div className="work-filter-bar" role="tablist" aria-label="Project Categories">
            {(['All', 'E-commerce', 'Software Development', 'AI Solutions'] as FilterCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`work-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                  onMouseEnter={() => setCursorMode('pointer')}
                  onMouseLeave={resetCursor}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Projects Display */}
          <div className="work-detail-grid" data-gsap-stagger="work-card-expanded">
            {filteredProjects.map((project) => {
              const detailRoute = getProjectDetailRoute(project.id);

              return (
                <article key={project.id} className="work-card-expanded">
                  {/* Visual Image with link */}
                  <Link
                    to={detailRoute}
                    className="work-card-img-wrap"
                    onMouseEnter={() => setCursorMode('view', 'VIEW')}
                    onMouseLeave={resetCursor}
                    aria-label={`Explore ${project.title} case study`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.category}`}
                      className="work-card-img"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="project-badge-corner">
                      <Badge variant="concept">{project.conceptLabel}</Badge>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="work-card-body">
                    <div>
                      <div className="work-card-meta">
                        <span>{project.category}</span>
                        <span className="work-card-meta-sep" aria-hidden="true">•</span>
                        <span className="work-card-meta-year">{project.year}</span>
                      </div>

                      <h2 className="work-card-title">
                        <Link
                          to={detailRoute}
                          onMouseEnter={() => setCursorMode('pointer')}
                          onMouseLeave={resetCursor}
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="work-card-summary">{project.summary}</p>

                      <div className="project-tags-wrap">
                        {project.tags.map((t) => (
                          <span key={t} className="project-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="work-card-actions">
                      <Button
                        to={detailRoute}
                        variant="primary"
                        size="sm"
                        icon={<ArrowUpRight size={16} />}
                        iconPosition="up-right"
                      >
                        View Case Study
                      </Button>

                      <Button
                        to={ROUTES.CONTACT}
                        variant="secondary"
                        size="sm"
                      >
                        Start Similar Project
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <ContactCTA />
    </div>
  );
};
