import FurnitureSymbol from './FurnitureSymbol';

/**
 * Renders crisp, luxury architectural visual thumbnails for every studio catalog item
 * (Walls, Rooms, Doors, Windows, and Furniture).
 */
export default function CatalogThumbnail({ kind, preset }) {
  if (kind === 'wall') {
    const type = preset.wallType;
    return (
      <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0 border border-gold/30 bg-[#0B0B0A]">
        {/* Subtle blueprint grid */}
        <path d="M14 0V56M28 0V56M42 0V56M0 14H56M0 28H56M0 42H56" stroke="#1E1D19" strokeWidth="0.7" />
        {type === 'corner' ? (
          <g>
            <path d="M12 42 V14 H44" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="square" />
            <path d="M12 42 V14 H44" fill="none" stroke="#C6A66B" strokeWidth="1.5" strokeDasharray="3 2" />
          </g>
        ) : type === 'glass' ? (
          <g>
            <rect x="6" y="23" width="44" height="10" fill="rgba(124,198,223,0.22)" stroke="#7CC6DF" strokeWidth="1.5" />
            <line x1="10" y1="28" x2="46" y2="28" stroke="#A9E2F5" strokeWidth="1.2" />
            <line x1="20" y1="23" x2="26" y2="33" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.6" />
            <line x1="34" y1="23" x2="40" y2="33" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.6" />
          </g>
        ) : type === 'gold' ? (
          <g>
            <rect x="6" y="21" width="44" height="14" fill="#C6A66B" stroke="#F5E1B0" strokeWidth="1.2" />
            <line x1="12" y1="21" x2="12" y2="35" stroke="#8C6B32" strokeWidth="1" />
            <line x1="28" y1="21" x2="28" y2="35" stroke="#8C6B32" strokeWidth="1" />
            <line x1="44" y1="21" x2="44" y2="35" stroke="#8C6B32" strokeWidth="1" />
          </g>
        ) : type === 'parapet' ? (
          <g>
            <rect x="6" y="24" width="44" height="8" fill="#5e5b52" stroke="#C6A66B" strokeWidth="1.2" />
            <line x1="16" y1="24" x2="16" y2="32" stroke="#2b2b28" strokeWidth="1" />
            <line x1="28" y1="24" x2="28" y2="32" stroke="#2b2b28" strokeWidth="1" />
            <line x1="40" y1="24" x2="40" y2="32" stroke="#2b2b28" strokeWidth="1" />
          </g>
        ) : (
          <g>
            {/* Exterior thick or interior partition wall */}
            <rect
              x="6"
              y={type === 'exterior' ? 19 : 23}
              width="44"
              height={type === 'exterior' ? 18 : 10}
              fill={type === 'exterior' ? '#EAE6DF' : '#C6A66B'}
              fillOpacity={type === 'exterior' ? 0.92 : 0.25}
              stroke={preset.color || '#FFFFFF'}
              strokeWidth="1.6"
            />
            {type === 'exterior' && (
              <path
                d="M10 37 L20 19 M22 37 L32 19 M34 37 L44 19"
                stroke="#0B0B0A"
                strokeWidth="1"
                opacity="0.35"
              />
            )}
          </g>
        )}
      </svg>
    );
  }

  if (kind === 'room') {
    const fills = {
      travertine: '#75634a',
      oak: '#6e4d30',
      basalt: '#2a2a27',
      marble: '#1b1c1f',
      water: '#1e7898',
      garden: '#355e3b',
    };
    const bg = fills[preset.material] || '#4a4336';
    return (
      <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0 border border-gold/30 bg-[#0B0B0A]">
        {/* Isometric-feel mini room box */}
        <rect x="7" y="9" width="42" height="38" fill={bg} stroke="#C6A66B" strokeWidth="2" />
        {/* Floor pattern */}
        {preset.material === 'oak' ? (
          <path d="M16 9V47M25 9V47M34 9V47M43 9V47" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
        ) : preset.material === 'water' ? (
          <path
            d="M12 20 Q20 16 28 20 T44 20 M12 31 Q20 27 28 31 T44 31 M12 40 Q20 36 28 40 T44 40"
            fill="none"
            stroke="rgba(180,240,255,0.45)"
            strokeWidth="1.2"
          />
        ) : preset.material === 'garden' ? (
          <g>
            <circle cx="20" cy="22" r="6" fill="rgba(138,184,143,0.4)" stroke="#8AB88F" strokeWidth="1" />
            <circle cx="37" cy="34" r="7" fill="rgba(138,184,143,0.4)" stroke="#8AB88F" strokeWidth="1" />
          </g>
        ) : (
          <path d="M21 9V47M35 9V47M7 22H49M7 35H49" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
        )}
        {/* Tiny room architectural indicator */}
        <rect x="23" y="45" width="10" height="3" fill="#0B0B0A" />
        <line x1="23" y1="47" x2="23" y2="39" stroke="#C6A66B" strokeWidth="1.4" />
      </svg>
    );
  }

  if (kind === 'door') {
    const t = preset.doorType;
    return (
      <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0 border border-gold/30 bg-[#0B0B0A]">
        <path d="M14 0V56M28 0V56M42 0V56M0 14H56M0 28H56M0 42H56" stroke="#1E1D19" strokeWidth="0.7" />
        {t === 'double' ? (
          <g>
            <line x1="10" y1="16" x2="10" y2="34" stroke="#D9BF8E" strokeWidth="2.8" />
            <line x1="46" y1="16" x2="46" y2="34" stroke="#D9BF8E" strokeWidth="2.8" />
            <path d="M10 34 A18 18 0 0 0 28 16" fill="rgba(198,166,107,0.16)" stroke="#C6A66B" strokeWidth="1.2" strokeDasharray="3 2" />
            <path d="M46 34 A18 18 0 0 1 28 16" fill="rgba(198,166,107,0.16)" stroke="#C6A66B" strokeWidth="1.2" strokeDasharray="3 2" />
          </g>
        ) : t === 'sliding' ? (
          <g>
            <rect x="7" y="22" width="42" height="12" fill="#0B0B0A" stroke="#7CC6DF" strokeWidth="1.5" />
            <line x1="10" y1="26" x2="32" y2="26" stroke="#A9E2F5" strokeWidth="2" />
            <line x1="24" y1="30" x2="46" y2="30" stroke="#7CC6DF" strokeWidth="2" />
          </g>
        ) : t === 'arch' ? (
          <g>
            <path d="M12 44 V26 A16 16 0 0 1 44 26 V44" fill="rgba(198,166,107,0.12)" stroke="#EAE6DF" strokeWidth="2" />
            <line x1="12" y1="44" x2="44" y2="44" stroke="#C6A66B" strokeWidth="1.2" strokeDasharray="3 2" />
          </g>
        ) : (
          <g>
            <line x1="14" y1="12" x2="14" y2="42" stroke="#C6A66B" strokeWidth={t === 'entrance' ? 4.2 : 3} />
            <path d="M14 42 A30 30 0 0 0 44 12" fill="rgba(198,166,107,0.15)" stroke="#C6A66B" strokeWidth="1.4" strokeDasharray="4 2.5" />
            <circle cx="14" cy="12" r="2.5" fill="#F5E1B0" />
          </g>
        )}
      </svg>
    );
  }

  if (kind === 'window') {
    const isPanoramic = preset.id === 'panoramic';
    const isSmall = preset.id === 'small';
    const x = isSmall ? 16 : isPanoramic ? 4 : 9;
    const w = isSmall ? 24 : isPanoramic ? 48 : 38;
    return (
      <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0 border border-gold/30 bg-[#0B0B0A]">
        <path d="M14 0V56M28 0V56M42 0V56M0 14H56M0 28H56M0 42H56" stroke="#1E1D19" strokeWidth="0.7" />
        {/* Wall stubs */}
        <line x1="2" y1="28" x2={x} y2="28" stroke="#EAE6DF" strokeWidth="6" />
        <line x1={x + w} y1="28" x2="54" y2="28" stroke="#EAE6DF" strokeWidth="6" />
        {/* Glass window unit */}
        <rect x={x} y="21" width={w} height="14" fill="rgba(124,198,223,0.22)" stroke="#7CC6DF" strokeWidth="1.6" />
        <line x1={x} y1="26" x2={x + w} y2="26" stroke="#A9E2F5" strokeWidth="1.1" />
        <line x1={x} y1="30" x2={x + w} y2="30" stroke="#7CC6DF" strokeWidth="1.1" />
      </svg>
    );
  }

  if (kind === 'furniture') {
    const pad = 10;
    const scale = Math.min((56 - pad * 2) / preset.width, (56 - pad * 2) / preset.height);
    const tx = (56 - preset.width * scale) / 2;
    const ty = (56 - preset.height * scale) / 2;
    return (
      <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0 border border-gold/30 bg-[#0B0B0A]">
        <g transform={`translate(${tx}, ${ty}) scale(${scale})`}>
          <FurnitureSymbol type={preset.type} width={preset.width} height={preset.height} color="#C6A66B" />
        </g>
      </svg>
    );
  }

  return null;
}

