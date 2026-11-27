import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import { DESIGN_PROCESS, SERVICES } from '../data/services';
import ServiceIcon from '../components/ServiceIcon';
import SectionHeader from '../components/SectionHeader';
import LuxuryImage from '../components/LuxuryImage';
import Reveal from '../components/Reveal';

export default function ServicesPage() {
  usePageMeta(
    'Our Services',
    'Discover OBSIDIAN Architecture Studio’s services: Architectural Design, Interior Design, Exterior Design, Landscape Architecture, 3D Visualization, and Construction Supervision.'
  );

  return (
    <div className="pt-28 lg:pt-36">
      {/* Header */}
      <section className="border-b border-obsidian-border pb-20">
        <div className="container-luxury">
          <span className="section-eyebrow mb-4">Our Services</span>
          <h1 className="heading-display max-w-4xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            Integrated Disciplines,{' '}
            <span className="italic text-gold">Singular Vision.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-muted sm:text-lg">
            We offer full-spectrum architectural and design stewardship—uniting conceptual mastery,
            visualization, landscape craft, and rigorous on-site supervision.
          </p>
        </div>
      </section>

      {/* Alternating Editorial Services Showcase */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury space-y-24 lg:space-y-32">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <Reveal key={service.id}>
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Image */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="group relative overflow-hidden border border-obsidian-border">
                      <div className="aspect-[16/11]">
                        <LuxuryImage
                          src={service.image}
                          alt={service.title}
                          wrapperClassName="h-full w-full"
                          className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute left-5 top-5 border border-gold/40 bg-obsidian/80 px-3.5 py-1.5 font-mono text-xs tracking-widest text-gold backdrop-blur-md">
                        {service.number}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center border border-gold/40 text-gold">
                        <ServiceIcon name={service.icon} className="h-5 w-5" />
                      </span>
                      <span className="text-xs uppercase tracking-editorial text-gold">
                        Discipline {service.number}
                      </span>
                    </div>

                    <h2 className="heading-display mt-6 text-3xl sm:text-4xl">{service.title}</h2>

                    <p className="mt-4 text-base leading-relaxed text-ivory-soft/90">
                      {service.shortDescription}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                      {service.fullDescription}
                    </p>

                    <div className="mt-7 border-t border-obsidian-border pt-6">
                      <p className="text-[11px] uppercase tracking-editorial text-gold">
                        Key Deliverables
                      </p>
                      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-ivory-soft"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <Link
                        to="/contact"
                        state={{ projectType: service.title }}
                        className="btn-outline-gold"
                      >
                        Inquire About {service.title}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Our Architectural Process */}
      <section className="border-t border-obsidian-border bg-obsidian-light py-24 lg:py-32">
        <div className="container-luxury">
          <Reveal>
            <SectionHeader
              eyebrow="Methodology"
              title="From First Sketch to Handover"
              subtitle="A transparent, four-stage architectural process engineered for clarity, precision, and peace of mind."
            />
          </Reveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {DESIGN_PROCESS.map((phase, index) => (
              <Reveal key={phase.step} delay={index * 80}>
                <div className="h-full border border-obsidian-border bg-obsidian p-8 transition-colors duration-300 hover:border-gold/50">
                  <span className="font-mono text-2xl text-gold">{phase.step}</span>
                  <div className="my-5 h-px w-10 bg-gold/40" />
                  <h3 className="font-serif text-2xl text-ivory">{phase.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                    {phase.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

