import { Link } from 'react-router-dom';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import { TEAM_MEMBERS } from '../data/team';
import LuxuryImage from '../components/LuxuryImage';
import Reveal from '../components/Reveal';

export default function TeamPage() {
  usePageMeta(
    'Our Team',
    'Meet the principals, interior directors, and senior architects of OBSIDIAN Architecture Studio.'
  );

  return (
    <div className="pt-28 lg:pt-36">
      {/* Header */}
      <section className="border-b border-obsidian-border pb-20">
        <div className="container-luxury">
          <span className="section-eyebrow mb-4">Our People</span>
          <h1 className="heading-display max-w-4xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            Architects, Artisans &{' '}
            <span className="italic text-gold">Spatial Strategists.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-muted sm:text-lg">
            Every OBSIDIAN commission is led directly by our partners—combining European
            architectural rigor, Milanese interior sensitivity, and global technical mastery.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <Reveal key={member.id} delay={(index % 3) * 80}>
                <article className="group flex h-full flex-col border border-obsidian-border bg-obsidian-light transition-all duration-500 hover:border-gold/50">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <LuxuryImage
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-luxury group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5">
                      <span className="inline-block border border-gold/40 bg-obsidian/75 px-3 py-1 text-[10px] uppercase tracking-editorial text-gold backdrop-blur-md">
                        {member.specialty}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p className="text-[11px] uppercase tracking-editorial text-gold">
                        {member.role}
                      </p>
                      <h2 className="mt-2 font-serif text-2xl text-ivory">{member.name}</h2>
                      <p className="mt-3 text-sm leading-relaxed text-ivory-muted">{member.bio}</p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-obsidian-border pt-4 text-xs text-ivory-soft">
                      <GraduationCap className="h-4 w-4 shrink-0 text-gold" />
                      <span>{member.credentials}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Careers / Atelier Invitation */}
          <Reveal className="mt-24">
            <div className="grid items-center gap-8 border border-obsidian-border bg-obsidian-light p-10 sm:p-14 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="section-eyebrow mb-3">Collaborate With Us</span>
                <h2 className="heading-display text-3xl sm:text-4xl">
                  Work Directly With Our Senior Principals
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-muted">
                  Whether you are commissioning a private residence, cultural flagship, or seeking
                  an architectural partnership, our leadership team is ready to discuss your vision.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link to="/contact" className="btn-gold">
                  Schedule a Meeting
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

