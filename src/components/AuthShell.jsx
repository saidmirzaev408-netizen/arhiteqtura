import LanguageSwitcher from './LanguageSwitcher';
import ObsidianLogo from './ObsidianLogo';

export function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.88-3c-1.07.72-2.45 1.15-4.05 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.28 6.61l4 3.1c.95-2.84 3.6-4.95 6.72-4.95z"
      />
    </svg>
  );
}

export default function AuthShell({ title, subtitle, children }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-obsidian px-4 py-12 sm:px-6">
      {/* Top-Right Language Switcher */}
      <div className="absolute right-4 top-4 z-30 sm:right-6 sm:top-6">
        <LanguageSwitcher />
      </div>
      {/* Architectural Subtle Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(198,166,107,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,166,107,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,166,107,0.14),transparent_62%)]"
      />

      {/* MASSIVE MONUMENTAL OBSIDIAN BACKGROUND WORDMARK */}
      <div
        aria-hidden="true"
        translate="no"
        className="notranslate pointer-events-none absolute inset-0 flex select-none flex-col items-center justify-center overflow-hidden px-4 text-center"
      >
        <span
          className="font-serif font-medium uppercase leading-none text-ivory/[0.16] drop-shadow-[0_0_45px_rgba(198,166,107,0.15)]"
          style={{
            fontSize: 'clamp(4.8rem, 19vw, 20rem)',
            letterSpacing: '0.14em',
          }}
        >
          OBSIDIAN
        </span>
        <span
          className="mt-3 font-sans font-normal uppercase text-gold/35 sm:mt-5"
          style={{
            fontSize: 'clamp(0.75rem, 2.5vw, 2.2rem)',
            letterSpacing: '0.52em',
          }}
        >
          ARCHITECTURE STUDIO
        </span>
      </div>

      {/* CENTERED LUXURY AUTH CARD WITH 4 CORNER ARCHITECTURAL NODES */}
      <div className="relative z-10 w-full max-w-[460px]">
        {/* Corner square nodes matching reference design */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-1.5 -top-1.5 z-20 h-2.5 w-2.5 bg-gold shadow-[0_0_12px_rgba(198,166,107,0.7)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1.5 -top-1.5 z-20 h-2.5 w-2.5 bg-gold shadow-[0_0_12px_rgba(198,166,107,0.7)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-20 h-2.5 w-2.5 bg-gold shadow-[0_0_12px_rgba(198,166,107,0.7)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 z-20 h-2.5 w-2.5 bg-gold shadow-[0_0_12px_rgba(198,166,107,0.7)]"
        />

        <div className="border border-gold/35 bg-obsidian-light/85 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-10">
          {/* Brand Emblem */}
          <div className="mx-auto mb-6 flex w-fit items-center justify-center">
            <ObsidianLogo showTagline size="md" />
          </div>

          {/* Headline & Subtitle */}
          <div className="text-center">
            <h1 className="font-serif text-2xl font-normal leading-snug text-ivory sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-ivory-muted sm:text-sm">
              {subtitle}
            </p>
          </div>

          <div className="mt-7">{children}</div>
        </div>
      </div>
    </section>
  );
}

