import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';

export default function ProjectsPage() {
  usePageMeta(
    'Our Projects',
    'Explore OBSIDIAN Architecture Studio’s portfolio of luxury residential, commercial, interior, and exterior architectural works.'
  );

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const getCategoryCount = (category) => {
    if (category === 'All') return PROJECTS.length;
    return PROJECTS.filter((project) => project.category === category).length;
  };

  return (
    <div className="pt-28 lg:pt-36">
      {/* Portfolio Header */}
      <section className="border-b border-obsidian-border pb-16">
        <div className="container-luxury">
          <span className="section-eyebrow mb-4">Portfolio Archive</span>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="heading-display max-w-3xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              Selected <span className="italic text-gold">Architectural Works</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-ivory-muted sm:text-base">
              Each project represents a bespoke dialogue between site, materiality, and timeless
              spatial composition.
            </p>
          </div>

          {/* Interactive Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-12 flex flex-wrap gap-3"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2.5 border px-5 py-3 text-xs font-medium uppercase tracking-wideplus transition-all duration-300 ease-luxury focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isActive
                      ? 'border-gold bg-gold text-obsidian'
                      : 'border-obsidian-border bg-obsidian-light text-ivory-soft hover:border-gold/60 hover:text-gold'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-obsidian/80' : 'text-gold/80'
                    }`}
                  >
                    0{getCategoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 lg:py-24">
        <div className="container-luxury">
          <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-editorial text-ivory-muted">
            <span>
              Showing <strong className="text-gold">{filteredProjects.length}</strong>{' '}
              {filteredProjects.length === 1 ? 'Commission' : 'Commissions'}
            </span>
            <span>{activeCategory}</span>
          </div>

          <div
            key={activeCategory}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 animate-fade-in"
          >
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 80}>
                <ProjectCard project={project} featured />
              </Reveal>
            ))}
          </div>

          {/* Commission CTA */}
          <Reveal className="mt-24">
            <div className="flex flex-col items-start justify-between gap-8 border border-obsidian-border bg-obsidian-light p-10 sm:p-14 md:flex-row md:items-center">
              <div className="max-w-xl">
                <span className="section-eyebrow mb-3">Private Commissions</span>
                <h2 className="heading-display text-3xl sm:text-4xl">
                  Ready to Commission Your Signature Space?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                  We accept a limited number of residential, commercial, and interior commissions
                  each year to ensure direct principal involvement.
                </p>
              </div>
              <Link to="/contact" className="btn-gold shrink-0">
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

