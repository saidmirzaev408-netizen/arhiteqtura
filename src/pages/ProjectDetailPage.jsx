import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import { getProjectById, PROJECTS } from '../data/projects';
import LuxuryImage from '../components/LuxuryImage';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = getProjectById(id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  usePageMeta(
    project ? project.title : 'Project Not Found',
    project ? project.excerpt : 'Requested architectural project was not found.'
  );

  useEffect(() => {
    setActiveImageIndex(0);
    setLightboxOpen(false);
  }, [id]);

  useEffect(() => {
    if (!lightboxOpen || !project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, project]);

  if (!project) {
    return (
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 pt-32 text-center">
        <span className="section-eyebrow mb-4 before:hidden">Archive Notice</span>
        <h1 className="heading-display text-4xl sm:text-5xl">Project Not Found</h1>
        <p className="mt-4 max-w-md text-sm text-ivory-muted">
          The architectural case study you are looking for may have moved or does not exist in our
          public archive.
        </p>
        <Link to="/projects" className="btn-gold mt-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </section>
    );
  }

  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <article className="pt-24">
      {/* Full-Bleed Architectural Hero */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden border-b border-obsidian-border">
        <div className="absolute inset-0">
          <LuxuryImage
            src={project.coverImage}
            alt={project.title}
            priority
            wrapperClassName="h-full w-full"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/30" />
        </div>

        <div className="container-luxury relative z-10 py-16 lg:py-20">
          <Link
            to="/projects"
            className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-ivory-soft transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-gold" />
            Back to All Projects
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            <span className="border border-gold/50 bg-obsidian/70 px-3.5 py-1.5 text-[11px] uppercase tracking-editorial text-gold backdrop-blur-md">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-ivory-soft">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              {project.location}
            </span>
          </div>

          <h1 className="heading-display mt-5 max-w-4xl text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-soft/90 sm:text-lg">
            {project.excerpt}
          </p>
        </div>
      </section>

      {/* Architectural Specifications Strip */}
      <section className="border-b border-obsidian-border bg-obsidian-light">
        <div className="container-luxury grid grid-cols-2 divide-obsidian-border sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
          {[
            { label: 'Location', value: project.location },
            { label: 'Year', value: project.year },
            { label: 'Gross Area', value: project.area },
            { label: 'Client', value: project.client },
            { label: 'Status', value: project.status },
          ].map((spec) => (
            <div key={spec.label} className="py-6 lg:px-6 lg:first:pl-0">
              <p className="text-[10px] uppercase tracking-editorial text-gold">{spec.label}</p>
              <p className="mt-1.5 font-serif text-lg text-ivory">{spec.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Narrative & Architectural Details */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury grid gap-14 lg:grid-cols-12">
          <Reveal className="space-y-10 lg:col-span-7">
            <div>
              <span className="section-eyebrow mb-4">Architectural Narrative</span>
              <h2 className="heading-display text-3xl sm:text-4xl">Concept & Spatial Vision</h2>
              <p className="mt-5 text-base leading-relaxed text-ivory-muted">
                {project.description}
              </p>
            </div>

            <div className="grid gap-8 border-t border-obsidian-border pt-10 sm:grid-cols-2">
              <div>
                <h3 className="font-serif text-xl text-ivory">The Challenge</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted">{project.challenge}</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-ivory">Our Solution</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted">{project.solution}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-8 lg:col-span-5">
            <div className="border border-obsidian-border bg-obsidian-light p-8">
              <h3 className="text-xs font-medium uppercase tracking-editorial text-gold">
                Material Palette
              </h3>
              <ul className="mt-5 space-y-3">
                {project.materials.map((material) => (
                  <li
                    key={material}
                    className="flex items-center gap-3 border-b border-obsidian-border/70 pb-3 text-sm text-ivory-soft last:border-none last:pb-0"
                  >
                    <span className="h-1.5 w-1.5 bg-gold" />
                    {material}
                  </li>
                ))}
              </ul>
            </div>

            {project.awards?.length > 0 && (
              <div className="border border-obsidian-border bg-obsidian-light p-8">
                <h3 className="text-xs font-medium uppercase tracking-editorial text-gold">
                  Recognition
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {project.awards.map((award) => (
                    <li key={award} className="flex items-start gap-3 text-sm text-ivory-soft">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{award}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Link to="/contact" className="btn-gold w-full">
              Inquire About a Similar Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Interactive Project Gallery */}
      <section className="border-t border-obsidian-border bg-obsidian-light/60 py-20 lg:py-28">
        <div className="container-luxury">
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="section-eyebrow mb-3">Visual Archive</span>
              <h2 className="heading-display text-3xl sm:text-4xl">Interactive Gallery</h2>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="btn-outline-gold px-5 py-2.5 text-[11px]"
            >
              <Expand className="h-3.5 w-3.5" />
              Full Screen
            </button>
          </div>

          {/* Active Gallery Frame */}
          <div className="mt-10 overflow-hidden border border-obsidian-border bg-obsidian">
            <div className="relative aspect-[16/10] w-full">
              <LuxuryImage
                src={project.gallery[activeImageIndex]}
                alt={`${project.title} — gallery view ${activeImageIndex + 1}`}
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveImageIndex(
                    (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
                  )
                }
                aria-label="Previous gallery image"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-obsidian/75 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveImageIndex((prev) => (prev + 1) % project.gallery.length)
                }
                aria-label="Next gallery image"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-obsidian/75 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="mt-5 grid grid-cols-4 gap-4">
            {project.gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                aria-label={`Select gallery image ${idx + 1}`}
                className={`relative aspect-[16/10] overflow-hidden border transition-all duration-300 ${
                  idx === activeImageIndex
                    ? 'border-gold ring-1 ring-gold'
                    : 'border-obsidian-border opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${project.title} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Related Works */}
      <section className="border-t border-obsidian-border py-20 lg:py-28">
        <div className="container-luxury">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow mb-3">Continue Exploring</span>
              <h2 className="heading-display text-3xl sm:text-4xl">Related Commissions</h2>
            </div>
            <Link to="/projects" className="btn-outline-gold">
              All Projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {relatedProjects.map((item) => (
              <ProjectCard key={item.id} project={item} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} full-screen gallery`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/96 p-4 backdrop-blur-xl sm:p-10"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close gallery"
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveImageIndex(
                (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
              )
            }
            aria-label="Previous image"
            className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-obsidian/70 text-ivory transition-colors hover:border-gold hover:text-gold sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="max-h-[85vh] max-w-6xl overflow-hidden border border-obsidian-border">
            <img
              src={project.gallery[activeImageIndex]}
              alt={`${project.title} full view ${activeImageIndex + 1}`}
              className="max-h-[85vh] w-auto object-contain"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              setActiveImageIndex((prev) => (prev + 1) % project.gallery.length)
            }
            aria-label="Next image"
            className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-obsidian/70 text-ivory transition-colors hover:border-gold hover:text-gold sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-editorial text-gold">
            0{activeImageIndex + 1} / 0{project.gallery.length}
          </div>
        </div>
      )}
    </article>
  );
}

