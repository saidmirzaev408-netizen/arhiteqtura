import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { COMPANY_STATS } from '../data/company';
import { TEAM_MEMBERS } from '../data/team';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import ServiceIcon from '../components/ServiceIcon';
import LuxuryImage from '../components/LuxuryImage';
import Reveal from '../components/Reveal';

export default function HomePage() {
  usePageMeta(
    '',
    'OBSIDIAN Architecture Studio creates timeless luxury residences, commercial landmarks, and refined interior and exterior spaces worldwide.'
  );

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const featuredTeam = TEAM_MEMBERS.slice(0, 3);

  return (
    <>
      {/* 1. FULL-SCREEN LUXURY HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-obsidian pt-24">
        {/* Background Architectural Image */}
        <div className="absolute inset-0">
          <LuxuryImage
            src="/images/hero-villa.jpg"
            alt="OBSIDIAN cantilevered dark basalt and warm-lit glass luxury residence overlooking reflective water at twilight"
            priority
            wrapperClassName="h-full w-full"
            className="h-full w-full animate-scale-slow object-cover object-center"
          />
          {/* Layered Luxury Dark & Warm Vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/65 to-obsidian/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/55" />
        </div>

        {/* Hero Foreground */}
        <div className="container-luxury relative z-10 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="animate-fade-in-up">
              <span className="section-eyebrow mb-6">
                Zürich · New York · Milan
              </span>
            </div>

            <h1
              className="heading-display animate-fade-in-up text-5xl leading-[1.06] sm:text-6xl lg:text-7xl"
              style={{ animationDelay: '100ms' }}
            >
              We Create Spaces <br className="hidden sm:inline" />
              <span className="italic text-gold">That Inspire.</span>
            </h1>

            <p
              className="mt-7 max-w-xl animate-fade-in-up text-base leading-relaxed text-ivory-soft/90 sm:text-lg"
              style={{ animationDelay: '220ms' }}
            >
              OBSIDIAN Architecture Studio is an international practice uniting monolithic
              architecture, bespoke interior design, and sculptural exterior environments with
              uncompromising precision.
            </p>

            <div
              className="mt-10 flex flex-wrap items-center gap-4 animate-fade-in-up"
              style={{ animationDelay: '340ms' }}
            >
              <Link to="/projects" className="btn-gold">
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link to="/studio" className="btn-outline-gold bg-obsidian/30 backdrop-blur-sm">
                <span>Design Studio</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link to="/contact" className="btn-outline-gold bg-obsidian/30 backdrop-blur-sm">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Bottom Hero Metrics & Scroll Cue */}
          <div
            className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-ivory/15 pt-8 sm:flex-row sm:items-end animate-fade-in"
            style={{ animationDelay: '520ms' }}
          >
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-12">
              {COMPANY_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl text-gold sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-ivory-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#studio-ethos"
              aria-label="Scroll to Studio Philosophy"
              className="group hidden items-center gap-3 text-xs uppercase tracking-editorial text-ivory-soft transition-colors hover:text-gold lg:inline-flex"
            >
              <span>Scroll</span>
              <span className="flex h-9 w-9 items-center justify-center border border-ivory/25 transition-colors group-hover:border-gold">
                <ArrowDown className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. STUDIO ETHOS & ABOUT PREVIEW */}
      <section id="studio-ethos" className="border-t border-obsidian-border bg-obsidian py-24 lg:py-32">
        <div className="container-luxury grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden border border-obsidian-border">
                <LuxuryImage
                  src="/images/about-studio.jpg"
                  alt="OBSIDIAN Architecture Studio atelier with architectural scale models and stone swatches"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Gold Corner Architectural Frame Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 hidden h-28 w-28 border-b border-r border-gold/60 sm:block"
              />
              <div className="mt-4 flex items-center justify-between border-t border-obsidian-border pt-4 text-xs uppercase tracking-editorial text-ivory-muted">
                <span>Est. 2008 — Zürich Atelier</span>
                <span className="text-gold">RIBA · AIA · ETH</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <SectionHeader
              eyebrow="Our Philosophy"
              title="Architecture Distilled to Permanence, Shadow, and Quiet Luxury."
              subtitle="We believe extraordinary spaces are felt before they are analyzed. Every OBSIDIAN commission balances sculptural rigor with tactile warmth—crafted from volcanic basalt, honed travertine, smoked oak, and patinated bronze."
            />

            <p className="mt-6 text-sm leading-relaxed text-ivory-muted">
              From cliffside residences along the Mediterranean to flagship cultural pavilions in
              Switzerland, our multidisciplinary team guides each project from initial site vision
              through white-glove construction supervision.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link to="/about" className="btn-outline-gold">
                Discover Our Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-wideplus text-ivory-muted">
                <Award className="h-4 w-4 text-gold" />
                <span>24 International Design Honors</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS PORTFOLIO */}
      <section className="border-t border-obsidian-border bg-obsidian-light/60 py-24 lg:py-32">
        <div className="container-luxury">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeader
                eyebrow="Selected Works"
                title="Signature Architectural Commissions"
                subtitle="A curated anthology of private residences, commercial landmarks, bespoke interiors, and contemplative exterior pavilions."
              />
            </Reveal>
            <Reveal delay={100}>
              <Link to="/projects" className="btn-outline-gold shrink-0">
                View Full Portfolio
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 90}>
                <ProjectCard project={project} featured />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES & DISCIPLINES */}
      <section className="border-t border-obsidian-border bg-obsidian py-24 lg:py-32">
        <div className="container-luxury">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeader
                eyebrow="Capabilities"
                title="Comprehensive Design & Architectural Stewardship"
                subtitle="Six integrated disciplines under one roof, ensuring seamless continuity from concept sketches to final architectural handover."
              />
            </Reveal>
            <Reveal delay={100}>
              <Link to="/services" className="btn-outline-gold shrink-0">
                Explore All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px border border-obsidian-border bg-obsidian-border sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 60}>
                <div className="group flex h-full flex-col justify-between bg-obsidian p-8 transition-colors duration-500 hover:bg-obsidian-light sm:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center border border-gold/30 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
                        <ServiceIcon name={service.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs tracking-widest text-ivory-muted/60">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-7 font-serif text-2xl font-normal text-ivory transition-colors group-hover:text-gold">
                      {service.title}
                    </h3>

                    <p className="mt-3.5 text-sm leading-relaxed text-ivory-muted">
                      {service.shortDescription}
                    </p>
                  </div>

                  <Link
                    to="/services"
                    className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-wideplus text-gold transition-transform duration-300 group-hover:translate-x-1"
                  >
                    Learn More
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL MANIFESTO QUOTE BAND */}
      <section className="relative overflow-hidden border-t border-obsidian-border bg-obsidian-light py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,166,107,0.12),transparent_55%)]"
        />
        <div className="container-luxury relative z-10 text-center">
          <Reveal>
            <Sparkles className="mx-auto mb-6 h-5 w-5 text-gold" strokeWidth={1.5} />
            <blockquote className="mx-auto max-w-4xl font-serif text-2xl italic leading-relaxed text-ivory sm:text-3xl lg:text-4xl">
              “True luxury in architecture is never loud. It is the exact weight of a bronze door,
              the silence of a stone courtyard, and the way twilight enters a room.”
            </blockquote>
            <p className="mt-7 text-xs uppercase tracking-editorial text-gold">
              Alexander Voss — Founding Principal, OBSIDIAN
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6. ARCHITECTURAL LEADERSHIP PREVIEW */}
      <section className="border-t border-obsidian-border bg-obsidian py-24 lg:py-32">
        <div className="container-luxury">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeader
                eyebrow="Leadership"
                title="The Architects Behind OBSIDIAN"
                subtitle="A dedicated partnership of architects, interior directors, and technical specialists united by an obsession with craft."
              />
            </Reveal>
            <Reveal delay={100}>
              <Link to="/team" className="btn-outline-gold shrink-0">
                Meet the Full Team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredTeam.map((member, index) => (
              <Reveal key={member.id} delay={index * 90}>
                <article className="group border border-obsidian-border bg-obsidian-light transition-colors duration-500 hover:border-gold/50">
                  <div className="aspect-[3/4] overflow-hidden">
                    <LuxuryImage
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-luxury group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] uppercase tracking-editorial text-gold">
                      {member.role}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-ivory">{member.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory-muted">{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

