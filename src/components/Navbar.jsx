import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, LogIn, LogOut, User } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import ObsidianLogo from './ObsidianLogo';
import { getCurrentUser, logoutUser, subscribeAuth } from '../utils/auth';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Studio', to: '/studio' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(() => getCurrentUser());
  const location = useLocation();

  useEffect(() => {
    return subscribeAuth(() => setUser(getCurrentUser()));
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxury ${scrolled || mobileOpen
          ? 'border-b border-obsidian-border/90 bg-obsidian/92 py-4 backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-b from-obsidian/80 to-transparent py-6'
        }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="container-luxury flex items-center justify-between gap-6"
      >
        {/* Brand Monogram */}
        <Link
          to="/"
          className="group flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian"
        >
          <ObsidianLogo size="md" />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-xs font-medium uppercase tracking-wideplus transition-colors duration-300 ${isActive ? 'text-gold' : 'text-ivory-soft hover:text-gold'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-px w-full origin-left bg-gold transition-transform duration-300 ease-luxury ${isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Language Switcher, Auth & CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <LanguageSwitcher />
          {user ? (
            <div className="flex items-center gap-2 border border-obsidian-border bg-obsidian-light/80 px-3 py-2 text-xs text-ivory-soft">
              <User className="h-3.5 w-3.5 text-gold" />
              <span className="max-w-[110px] truncate">{user.fullName}</span>
              <button
                type="button"
                onClick={logoutUser}
                title="Sign Out"
                aria-label="Sign Out"
                className="ml-1 text-ivory-muted transition-colors hover:text-gold"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 border border-obsidian-border bg-obsidian-light/80 px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-wideplus text-ivory-soft transition-colors hover:border-gold hover:text-gold"
            >
              <LogIn className="h-3.5 w-3.5 text-gold" />
              <span>Sign In</span>
            </Link>
          )}
          <Link to="/contact" className="btn-outline-gold px-4 py-2.5 text-[11px]">
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-11 w-11 items-center justify-center border border-obsidian-border text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto bg-obsidian/98 backdrop-blur-2xl transition-all duration-500 ease-luxury lg:hidden ${mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
          }`}
      >
        <div className="container-luxury flex min-h-full flex-col justify-between py-10">
          <ul className="space-y-2 border-t border-obsidian-border pt-6">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-obsidian-border/70 py-4 font-serif text-2xl transition-colors ${isActive ? 'text-gold' : 'text-ivory hover:text-gold'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-editorial text-ivory-muted">
                    0{idx + 1}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-4">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-editorial text-gold">
                Language / Til
              </p>
              <LanguageSwitcher fullWidth />
            </div>
            {user ? (
              <div className="flex items-center justify-between border border-obsidian-border bg-obsidian-light px-4 py-3 text-xs text-ivory-soft">
                <span className="inline-flex items-center gap-2">
                  <User className="h-4 w-4 text-gold" />
                  <span>{user.fullName}</span>
                </span>
                <button
                  type="button"
                  onClick={logoutUser}
                  className="inline-flex items-center gap-1.5 uppercase tracking-wider text-gold"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link to="/login" className="btn-outline-gold w-full py-3">
                  <span>Sign In</span>
                </Link>
                <Link to="/register" className="btn-gold w-full py-3">
                  <span>Register</span>
                </Link>
              </div>
            )}
            <Link to="/contact" className="btn-gold w-full">
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-obsidian-border pt-6 text-xs text-ivory-muted">
              <span>Zürich · New York · Milan</span>
              <a
                href="mailto:atelier@obsidianstudio.arch"
                className="text-gold hover:underline"
              >
                atelier@obsidianstudio.arch
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

