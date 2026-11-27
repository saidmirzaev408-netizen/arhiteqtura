import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, Globe2, ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import { COMPANY_STATS, PHILOSOPHY_PILLARS, STUDIO_CONTACT } from '../data/company';
import { TEAM_MEMBERS } from '../data/team';
import SectionHeader from '../components/SectionHeader';
import LuxuryImage from '../components/LuxuryImage';
import Reveal from '../components/Reveal';

const HONORS = [
  { year: '2025', award: 'World Architecture Festival — Private Residence Shortlist', project: 'Villa Noir' },
  { year: '2025', award: 'European Commercial Architecture Prize', project: 'Aurelia Cultural Pavilion' },
  { year: '2025', award: 'Prix Versailles — World Selection Interior', project: 'Atelier Kronos Gallery' },
  { year: '2024', award: 'Interior Design Best of Year — Luxury Residence', project: 'Penthouse Lumière' },
  { year: '2024', award: 'AIA Western Mountain Honor Award', project: 'Casa Monolith' },
];

export default function AboutPage() {
  usePageMeta(
    'About Us',
    'Learn about OBSIDIAN Architecture Studio — our architectural philosophy, international awards, statistics, and leadership team.'
  );

  return (
    <div className="pt-28 lg:pt-36">
      {/* Page Hero */}
      <section className="border-b border-obsidian-border pb-20">
        <div className="container-luxury">
          <span className="section-eyebrow mb-4">About OBSIDIAN</span>
          <h1 className="heading-display max-w-4xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            Crafting Monolithic Architecture Defined by{' '}
            <span className="italic text-gold">Restraint & Permanence.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-muted sm:text-lg">
            Founded in Zürich in 2008, OBSIDIAN Architecture Studio has evolved into an
            international design practice with ateliers in Zürich, New York, and Milan—serving
            discerning private clients, cultural foundations, and visionary developers.
          </p>
        </div>
      </section>

      {/* Studio Introduction Split */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="aspect-[16/11] overflow-hidden border border-obsidian-border">
              <LuxuryImage
                src="/images/about-studio.jpg"
                alt="Inside OBSIDIAN Architecture Studio atelier"
                priority
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <span className="section-eyebrow mb-4">Our Heritage</span>
            <h2 className="heading-display text-3xl sm:text-4xl">
              Where Swiss Precision Meets Sculptural Emotion
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ivory-muted sm:text-base">
              Every project begins not with a template, but with silence—studying the angle of
              winter sunlight, the geology of the site, and the daily rituals of those who will
              inhabit the space.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory-muted sm:text-base">
              Our architects, interior specialists, and landscape designers collaborate as a single
              atelier, ensuring that structural cantilevers, stone veining, and custom bronze
              hardware speak one cohesive architectural language.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-obsidian-border pt-7">
              <div className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-medium text-ivory">Global Reach</p>
                  <p className="mt-1 text-xs text-ivory-muted">12 countries across Europe, US & Asia</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-medium text-ivory">Turnkey Rigor</p>
                  <p className="mt-1 text-xs text-ivory-muted">Concept through site supervision</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Statistics Band */}
      <section className="border-y border-obsidian-border bg-obsidian-light py-16">
        <div className="container-luxury grid grid-cols-2 gap-10 lg:grid-cols-4">
          {COMPANY_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 70}>
              <div className="border-l border-gold/40 pl-6">
                <p className="font-serif text-4xl text-gold sm:text-5xl">{stat.value}</p>
                <p className="mt-2 text-xs uppercase tracking-editorial text-ivory-muted">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Philosophy & Vision Pillars */}
      <section className="py-24 lg:py-32">
        <div className="container-luxury">
          <Reveal>
            <SectionHeader
              eyebrow="Philosophy & Vision"
              title="Four Guiding Principles of Our Practice"
              subtitle="Our design methodology balances poetic atmosphere with uncompromising engineering discipline."
            />
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {PHILOSOPHY_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.number} delay={index * 80}>
                <div className="h-full border border-obsidian-border bg-obsidian-light p-8 transition-colors duration-300 hover:border-gold/50 sm:p-10">
                  <span className="font-mono text-xs tracking-widest text-gold">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl text-ivory">{pillar.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ivory-muted">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* International Honors */}
      <section className="border-t border-obsidian-border bg-obsidian-light/70 py-24">
        <div className="container-luxury">
          <Reveal>
            <SectionHeader
              eyebrow="Recognition"
              title="Selected Awards & Honors"
              subtitle="Our commissions have been recognized by leading international architectural juries and publications."
            />
          </Reveal>

          <div className="mt-12 divide-y divide-obsidian-border border-y border-obsidian-border">
            {HONORS.map((item, idx) => (
              <Reveal key={`${item.year}-${item.project}`} delay={idx * 50}>
                <div className="grid items-center gap-4 py-6 sm:grid-cols-12">
                  <span className="font-mono text-sm text-gold sm:col-span-2">{item.year}</span>
                  <div className="flex items-center gap-3 sm:col-span-6">
                    <Award className="h-4 w-4 shrink-0 text-gold/80" />
                    <span className="text-base text-ivory">{item.award}</span>
                  </div>
                  <span className="text-xs uppercase tracking-wideplus text-ivory-muted sm:col-span-4 sm:text-right">
                    {item.project}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Global Ateliers & Team Preview */}
      <section className="border-t border-obsidian-border py-24 lg:py-32">
        <div className="container-luxury">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeader
                eyebrow="Our Architects"
                title="Led by Seasoned Principals"
                subtitle="Meet the partners and senior directors guiding every OBSIDIAN project."
              />
            </Reveal>
            <Reveal delay={80}>
              <Link to="/team" className="btn-outline-gold">
                View Full Team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {TEAM_MEMBERS.slice(0, 3).map((member, index) => (
              <Reveal key={member.id} delay={index * 90}>
                <div className="border border-obsidian-border bg-obsidian-light">
                  <div className="aspect-[3/4] overflow-hidden">
                    <LuxuryImage
                      src={member.image}
                      alt={member.name}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] uppercase tracking-editorial text-gold">
                      {member.role}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-ivory">{member.name}</h3>
                    <p className="mt-1 text-xs text-ivory-muted">{member.credentials}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Studios Bar */}
          <div className="mt-20 grid gap-6 border-t border-obsidian-border pt-14 md:grid-cols-3">
            {STUDIO_CONTACT.studios.map((studio) => (
              <div key={studio.city} className="border border-obsidian-border bg-obsidian-light p-6">
                <p className="text-xs uppercase tracking-editorial text-gold">{studio.role}</p>
                <h3 className="mt-2 font-serif text-2xl text-ivory">{studio.city}</h3>
                <p className="mt-2 text-sm text-ivory-muted">{studio.address}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/contact" className="btn-gold">
              Begin a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

