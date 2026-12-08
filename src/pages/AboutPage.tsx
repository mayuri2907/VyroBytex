import React from 'react';
import { ArrowUpRight, Code2, Users, Compass, ShieldCheck } from 'lucide-react';
import { BRAND, WORKING_PRINCIPLES, PROCESS_STEPS } from '../data/content';
import { ROUTES } from '../lib/routes';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TeamSection } from '../components/sections/TeamSection';
import { ContactCTA } from '../components/sections/ContactCTA';
import { usePageSEO } from '../hooks/usePageSEO';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '../lib/seo';
import './AboutPage.css';

export const AboutPage: React.FC = () => {
  usePageSEO({
    title: 'About Vyrobytex | Philosophy, Team & Engineering Standards',
    description:
      'Learn about Vyrobytex, founder Navin Chaudhary, our engineering team, operating principles, and disciplined approach to custom software and web development.',
    canonicalPath: '/about',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'About', url: '/about' },
        ]),
        buildOrganizationSchema(),
      ],
    },
  });

  const heroRef = useScrollReveal({ yOffset: 20 });
  const storyRef = useScrollReveal();
  const principlesRef = useScrollReveal();
  const processRef = useScrollReveal();

  return (
    <div className="about-page">
      {/* Hero */}
      <section ref={heroRef} className="services-page-hero">
        <div className="container">
          <div data-gsap="fade-up">
            <Badge variant="concept">
              About Vyrobytex
            </Badge>

            <h1 className="page-hero-title">
              Digital Experiences. <br />
              <span className="outlined-text">Grounded in Business Reality.</span>
            </h1>

            <p className="about-hero-lead">
              Vyrobytex is an independent digital solutions company focused on building custom
              websites, bespoke software, e-commerce platforms, and practical AI integrations that
              deliver genuine commercial value.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Introduction & Founder Profile */}
      <section ref={storyRef} className="section-padding">
        <div className="container">
          <div className="about-story-grid">
            <div data-gsap="fade-up">
              <SectionHeading
                label="Company & Leadership"
                title={
                  <>
                    More Than a Website. <br />
                    A Digital Partnership.
                  </>
                }
                subtitle="How Vyrobytex approaches design, technology, and client collaboration."
              />

              <p className="about-body-p">
                Vyrobytex was founded by <strong>{BRAND.founder}</strong> with a singular focus: to
                help businesses establish digital experiences that are not only visually memorable, but
                technically sound, accessible, and aligned with measurable business objectives.
              </p>

              <p className="about-body-p">
                Rather than treating website development as a one-off visual task, we approach every
                project as an essential communication tool between a company and its customers. Every
                interaction, typographic layout, and code architecture is engineered to build authority
                and make customer journeys effortless.
              </p>

              {/* Founder Biography Card */}
              <div className="about-quote-box">
                <div className="about-bio-eyebrow-row">
                  <div className="about-bio-dot" aria-hidden="true" />
                  <div className="about-bio-eyebrow">Founder Biography</div>
                </div>

                <div className="about-bio-name">{BRAND.founder}</div>
                <div className="about-bio-role">Founder, Vyrobytex</div>
                <p className="about-bio-copy">
                  Navin leads creative direction and software architecture at Vyrobytex. Working
                  directly with business owners and product teams, he bridges contemporary visual
                  design with clean full-stack engineering, ensuring every delivered system is
                  reliable, fast, and maintainable.
                </p>
              </div>
            </div>

            {/* Approach Card */}
            <div data-gsap="fade-up" className="about-ethos-card">
              <h3 className="about-ethos-title">Our Delivery Ethos</h3>

              <div className="about-ethos-list">
                <div className="about-ethos-item">
                  <Code2 size={20} className="about-ethos-icon" aria-hidden="true" />
                  <div>
                    <h4 className="about-ethos-item-title">Bespoke Engineering</h4>
                    <p className="about-ethos-item-desc">
                      Zero generic visual templates or bloated drag-and-drop page builders. Every build uses clean, modular code.
                    </p>
                  </div>
                </div>

                <div className="about-ethos-item">
                  <Users size={20} className="about-ethos-icon" aria-hidden="true" />
                  <div>
                    <h4 className="about-ethos-item-title">Direct Founder Collaboration</h4>
                    <p className="about-ethos-item-desc">
                      You work directly with founder Navin Chaudhary through discovery, design, and code deployment.
                    </p>
                  </div>
                </div>

                <div className="about-ethos-item">
                  <Compass size={20} className="about-ethos-icon" aria-hidden="true" />
                  <div>
                    <h4 className="about-ethos-item-title">Commercial Focus</h4>
                    <p className="about-ethos-item-desc">
                      Every feature is measured against business clarity, conversion rate, and user convenience.
                    </p>
                  </div>
                </div>

                <div className="about-ethos-item">
                  <ShieldCheck size={20} className="about-ethos-icon" aria-hidden="true" />
                  <div>
                    <h4 className="about-ethos-item-title">Transparent Scope &amp; Support</h4>
                    <p className="about-ethos-item-desc">
                      Fixed milestone pricing with zero hidden fees and optional ongoing technical maintenance agreements.
                    </p>
                  </div>
                </div>
              </div>

              <div className="about-ethos-cta">
                <Button
                  to={ROUTES.CONTACT}
                  variant="primary"
                  size="md"
                  icon={<ArrowUpRight size={16} />}
                  iconPosition="up-right"
                  style={{ width: '100%' }}
                >
                  Start a Project Conversation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Vyrobytex Team */}
      <TeamSection variant="full" id="team" />

      {/* Working Principles */}
      <section ref={principlesRef} className="section-padding about-principles-section">
        <div className="container">
          <div data-gsap="fade-up">
            <SectionHeading
              label="Working Principles"
              title={
                <>
                  The Standards We Uphold. <br />
                  <span className="outlined-text">Every Single Project.</span>
                </>
              }
              subtitle="Our 5 core operating principles that guide our technical architecture, design choices, and client relationships."
            />
          </div>

          <div className="values-grid" data-gsap-stagger="value-card">
            {WORKING_PRINCIPLES.map((principle) => (
              <div key={principle.number} className="value-card">
                <span className="value-card-num">{principle.number}</span>
                <h3 className="value-card-title">{principle.title}</h3>
                <p className="value-card-desc">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process Timeline */}
      <section ref={processRef} className="section-padding about-process-section">
        <div className="container">
          <div data-gsap="fade-up">
            <SectionHeading
              label="Work Process"
              title={
                <>
                  From Initial Idea <br />
                  <span className="outlined-text">To Production Launch.</span>
                </>
              }
              subtitle="How projects move systematically from initial conversation through design, development, testing, and deployment."
            />
          </div>

          <div className="process-grid" data-gsap-stagger="process-card">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="process-card">
                <div className="process-step-indicator">
                  <span className="process-step-num">{step.step}</span>
                  <span className="process-step-dot" aria-hidden="true" />
                </div>
                <div className="process-subtitle">{step.subtitle}</div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-description">{step.description}</p>
                <div className="process-activities">
                  {step.keyActivities.map((act) => (
                    <div key={act} className="process-activity-item">
                      <span className="process-activity-bullet" aria-hidden="true" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <ContactCTA />
    </div>
  );
};
