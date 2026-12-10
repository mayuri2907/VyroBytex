import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/content';
import { ROUTES, getProjectDetailRoute } from '../../lib/routes';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useCursor } from '../../hooks/useCursor';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './SelectedWork.css';

export const SelectedWork: React.FC = () => {
  const { setCursorMode, resetCursor } = useCursor();
  const sectionRef = useScrollReveal();

  const [featuredProject, ...secondaryProjects] = PROJECTS;

  return (
    <section ref={sectionRef} className="selected-work-section section-padding" aria-label="Selected Work">
      <div className="container">
        <div data-gsap="fade-up">
          <SectionHeading
            label="Portfolio"
            title={
              <>
                Selected Work &amp; <br />
                <span className="outlined-text">Design Explorations.</span>
              </>
            }
            subtitle="Explore high-fidelity concept architectures demonstrating our visual direction, engineering standards, and technical precision."
          />
        </div>

        {/* Featured Primary Case Study (Stitch 5/7 Editorial Split) */}
        {featuredProject && (
          <article className="featured-project-card" data-gsap="fade-up">
            <div className="project-info-container">
              <div className="project-category-meta">
                <span>{featuredProject.category}</span>
                <span className="project-meta-sep" aria-hidden="true">•</span>
                <span className="project-meta-year">{featuredProject.year}</span>
              </div>

              <h3 className="project-title">
                <Link
                  to={getProjectDetailRoute(featuredProject.id)}
                  onMouseEnter={() => setCursorMode('pointer')}
                  onMouseLeave={resetCursor}
                >
                  {featuredProject.title}
                </Link>
              </h3>

              <p className="project-summary">{featuredProject.summary}</p>

              <div className="project-tags-wrap">
                {featuredProject.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-footer-row">
                <Button
                  to={getProjectDetailRoute(featuredProject.id)}
                  variant="primary"
                  size="md"
                  icon={<ArrowUpRight size={17} />}
                  iconPosition="up-right"
                >
                  View Case Study
                </Button>
              </div>
            </div>

            <Link
              to={getProjectDetailRoute(featuredProject.id)}
              className="project-image-container"
              onMouseEnter={() => setCursorMode('view', 'VIEW')}
              onMouseLeave={resetCursor}
              aria-label={`View ${featuredProject.title} case study`}
            >
              <img
                src={featuredProject.image}
                alt={`${featuredProject.title} — ${featuredProject.category} concept showcase`}
                className="project-image"
                loading="lazy"
                decoding="async"
              />
              <div className="project-image-overlay" />
              <div className="project-badge-corner">
                <Badge variant="concept">{featuredProject.conceptLabel}</Badge>
              </div>
            </Link>
          </article>
        )}

        {/* Secondary Selected Projects (Stitch 2-Column Interactive Cards) */}
        {secondaryProjects.length > 0 && (
          <div className="secondary-projects-grid" data-gsap-stagger="project-card">
            {secondaryProjects.map((project) => {
              const detailRoute = getProjectDetailRoute(project.id);

              return (
                <article key={project.id} className="secondary-project-card">
                  <Link
                    to={detailRoute}
                    className="secondary-project-media"
                    onMouseEnter={() => setCursorMode('view', 'VIEW')}
                    onMouseLeave={resetCursor}
                    aria-label={`View ${project.title} case study`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.category} concept showcase`}
                      className="project-image"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="project-badge-corner">
                      <Badge variant="concept">{project.conceptLabel}</Badge>
                    </div>
                  </Link>

                  <div className="secondary-project-body">
                    <div className="secondary-project-header">
                      <div className="project-category-meta">
                        <span>{project.category}</span>
                        <span className="project-meta-sep" aria-hidden="true">•</span>
                        <span className="project-meta-year">{project.year}</span>
                      </div>
                      <Link
                        to={detailRoute}
                        className="secondary-project-arrow"
                        aria-label={`Open ${project.title}`}
                        onMouseEnter={() => setCursorMode('pointer')}
                        onMouseLeave={resetCursor}
                      >
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>

                    <h3 className="secondary-project-title">
                      <Link
                        to={detailRoute}
                        onMouseEnter={() => setCursorMode('pointer')}
                        onMouseLeave={resetCursor}
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="secondary-project-summary">{project.summary}</p>

                    <div className="project-tags-wrap">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Explore All Projects Button */}
        <div className="selected-work-cta-row" data-gsap="fade-up">
          <Button
            to={ROUTES.WORK}
            variant="secondary"
            size="md"
            icon={<ArrowUpRight size={16} />}
            iconPosition="up-right"
          >
            Explore Complete Portfolio &amp; Showcase
          </Button>
        </div>
      </div>
    </section>
  );
};
