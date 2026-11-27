import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import LuxuryImage from './LuxuryImage';

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className="group relative flex flex-col overflow-hidden border border-obsidian-border bg-obsidian-light transition-all duration-500 ease-luxury hover:border-gold/50">
      <Link
        to={`/projects/${project.id}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
        aria-label={`View project details for ${project.title}`}
      >
        <div className={`relative overflow-hidden ${featured ? 'aspect-[16/11]' : 'aspect-[4/3]'}`}>
          <LuxuryImage
            src={project.coverImage}
            alt={`${project.title} — ${project.category} in ${project.location}`}
            wrapperClassName="h-full w-full"
            className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-65" />

          {/* Top Category Pill */}
          <div className="absolute left-5 top-5">
            <span className="inline-block border border-gold/40 bg-obsidian/75 px-3 py-1.5 text-[10px] font-medium uppercase tracking-editorial text-gold backdrop-blur-md">
              {project.category}
            </span>
          </div>

          {/* Hover Arrow Indicator */}
          <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-ivory/20 bg-obsidian/70 text-ivory backdrop-blur-md transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between text-xs text-ivory-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                {project.location}
              </span>
              <span className="font-mono text-[11px] tracking-wider text-gold/80">
                {project.year}
              </span>
            </div>

            <h3 className="mt-3 font-serif text-2xl font-normal text-ivory transition-colors duration-300 group-hover:text-gold">
              {project.title}
            </h3>

            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ivory-muted">
              {project.excerpt}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-obsidian-border pt-4 text-xs uppercase tracking-wideplus text-ivory-soft">
            <span>{project.area}</span>
            <span className="inline-flex items-center gap-1.5 text-gold transition-transform duration-300 group-hover:translate-x-1">
              View Case Study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

