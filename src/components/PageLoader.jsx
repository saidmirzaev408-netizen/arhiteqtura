import { useEffect, useState } from 'react';
import { ObsidianIcon } from './ObsidianLogo';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 650);
    const hideTimer = setTimeout(() => setVisible(false), 1150);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading OBSIDIAN Architecture Studio"
      role="status"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian transition-opacity duration-500 ease-luxury ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <ObsidianIcon className="h-16 w-20" />
        <div className="text-center">
          <p className="font-serif text-xl tracking-[0.35em] text-ivory">OBSIDIAN</p>
          <p className="mt-1.5 text-[10px] uppercase tracking-[0.32em] text-gold">
            Architecture · Design · Build · Inspire
          </p>
        </div>
        <div className="mt-2 h-px w-36 overflow-hidden bg-obsidian-border">
          <div className="h-full w-full origin-left animate-line-expand bg-gold" />
        </div>
      </div>
    </div>
  );
}

