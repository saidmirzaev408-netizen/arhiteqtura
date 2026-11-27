/**
 * Bespoke OBSIDIAN metallic-gold architectural skyline-in-arch emblem.
 */
export function ObsidianIcon({ className = 'h-10 w-10' }) {
  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="obsidianGoldGrad" x1="12" y1="8" x2="108" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E1B0" />
          <stop offset="42%" stopColor="#D4B475" />
          <stop offset="72%" stopColor="#B8924F" />
          <stop offset="100%" stopColor="#8C6B32" />
        </linearGradient>
        <linearGradient id="obsidianGoldBright" x1="30" y1="15" x2="90" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0C8" />
          <stop offset="50%" stopColor="#C6A66B" />
          <stop offset="100%" stopColor="#947139" />
        </linearGradient>
      </defs>

      {/* Sweeping Outer Gold Arch */}
      <path
        d="M20 72 C13 42, 32 14, 60 14 C86 14, 104 34, 102 58 C100 37, 83 20, 60 20 C36 20, 20 42, 23 70 Z"
        fill="url(#obsidianGoldGrad)"
      />

      {/* Left Slanted Tower */}
      <path
        d="M25 87 L25 69 L44 55 L44 85 L39 85 L39 63 L31 69 L31 87 Z"
        fill="url(#obsidianGoldGrad)"
      />

      {/* Center Tallest Architectural Tower */}
      <path
        d="M48 84 L48 35 L66 21 L66 84 L60 84 L60 31 L54 36 L54 84 Z"
        fill="url(#obsidianGoldBright)"
      />

      {/* Right Slanted Tower */}
      <path
        d="M70 84 L70 43 L92 59 L92 89 L86 89 L86 62 L75 54 L75 84 Z"
        fill="url(#obsidianGoldGrad)"
      />

      {/* Curved Gold Horizon Base Arc */}
      <path
        d="M4 102 Q58 76 116 102 Q58 86 4 102 Z"
        fill="url(#obsidianGoldBright)"
      />
    </svg>
  );
}

export default function ObsidianLogo({ showTagline = false, size = 'md' }) {
  const iconSizes = {
    sm: 'h-9 w-10',
    md: 'h-10 w-11',
    lg: 'h-14 w-16',
  };

  return (
    <span translate="no" className="notranslate inline-flex items-center gap-3">
      <ObsidianIcon className={`${iconSizes[size] || iconSizes.md} shrink-0`} />
      <span
        aria-hidden="true"
        className="h-9 w-px bg-gradient-to-b from-transparent via-gold/80 to-transparent"
      />
      <span className="flex flex-col text-left">
        <span
          className={`font-serif font-medium tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-b from-[#F5E1B0] via-[#C6A66B] to-[#9E7C44] ${
            size === 'lg' ? 'text-2xl' : 'text-lg'
          }`}
        >
          OBSIDIAN
        </span>
        <span className="text-[9px] uppercase tracking-[0.34em] text-gold/90">
          Architecture
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[7.5px] uppercase tracking-[0.26em] text-ivory-muted">
            Design · Build · Inspire
          </span>
        )}
      </span>
    </span>
  );
}

