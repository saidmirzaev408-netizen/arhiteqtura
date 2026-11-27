import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/company';
import ObsidianLogo from './ObsidianLogo';

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Our Services', to: '/services' },
  { label: 'Design Studio', to: '/studio' },
  { label: 'Our Team', to: '/team' },
  { label: 'Contact Us', to: '/contact' },
];

const DISCIPLINES = [
  'Architectural Design',
  'Interior Design',
  'Exterior Design',
  'Landscape Architecture',
  '3D Visualization',
  'Construction Supervision',
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-obsidian-border bg-obsidian-light text-ivory">
      {/* Top Consultation Band */}
      <div className="border-b border-obsidian-border">
        <div className="container-luxury flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
          <div>
            <span className="section-eyebrow mb-3">Private Commissions</span>
            <h2 className="heading-display text-3xl sm:text-4xl">
              Have an Extraordinary Vision in Mind?
            </h2>
          </div>
          <Link to="/contact" className="btn-gold shrink-0">
            <span>Schedule a Consultation</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-luxury grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand Column */}
        <div className="lg:col-span-4">
          <Link to="/" className="inline-flex items-center">
            <ObsidianLogo showTagline size="md" />
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory-muted">
            An international luxury architecture, interior, and exterior design atelier dedicated to
            sculpting timeless residences, cultural landmarks, and contemplative spaces worldwide.
          </p>

          <div className="mt-7 flex items-center gap-3">
            {Object.entries(STUDIO_CONTACT.socials).map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`OBSIDIAN on ${name}`}
                className="border border-obsidian-border px-3 py-1.5 text-[11px] uppercase tracking-wider text-ivory-muted transition-colors hover:border-gold hover:text-gold"
              >
                {name.slice(0, 2)}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-medium uppercase tracking-editorial text-gold">
            Studio
          </h3>
          <ul className="mt-5 space-y-3">
            {FOOTER_NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-ivory-muted transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-medium uppercase tracking-editorial text-gold">
            Disciplines
          </h3>
          <ul className="mt-5 space-y-3">
            {DISCIPLINES.map((discipline) => (
              <li key={discipline}>
                <Link
                  to="/services"
                  className="text-sm text-ivory-muted transition-colors hover:text-gold"
                >
                  {discipline}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-medium uppercase tracking-editorial text-gold">
            Headquarters
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-ivory-muted">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {STUDIO_CONTACT.address.street}
                <br />
                {STUDIO_CONTACT.address.city}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <a
                href={`tel:${STUDIO_CONTACT.phone.replace(/\s+/g, '')}`}
                className="transition-colors hover:text-gold"
              >
                {STUDIO_CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="transition-colors hover:text-gold"
              >
                {STUDIO_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-obsidian-border">
        <div className="container-luxury flex flex-col items-center justify-between gap-4 py-6 text-xs text-ivory-muted sm:flex-row">
          <p>© {new Date().getFullYear()} OBSIDIAN Architecture Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Zürich · New York · Milan</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 uppercase tracking-wider text-gold transition-colors hover:text-gold-light"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

