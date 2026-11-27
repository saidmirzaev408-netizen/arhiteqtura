import { useState } from 'react';

/**
 * Optimized image component with smooth fade-in reveal and graceful fallback.
 */
export default function LuxuryImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  priority = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-obsidian-light ${wrapperClassName}`}>
      {!loaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-obsidian-light via-obsidian-lighter to-obsidian-light"
        />
      )}

      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-obsidian-light to-obsidian p-6 text-center">
          <div className="mb-3 h-10 w-10 border border-gold/40 p-2">
            <div className="h-full w-full border border-gold/20" />
          </div>
          <span className="font-serif text-sm tracking-wide text-ivory-muted">
            OBSIDIAN Architectural Archive
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`transition-opacity duration-700 ease-luxury ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}

