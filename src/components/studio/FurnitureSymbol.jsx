/**
 * Rich, luxury architectural top-down illustrated furniture & landscape artwork.
 */
export default function FurnitureSymbol({
  type,
  width,
  height,
  color = '#C6A66B',
  selected = false,
}) {
  const accent = selected ? '#FFFFFF' : color;

  switch (type) {
    case 'sofa':
      return (
        <g>
          {/* Soft drop shadow */}
          <rect x={3} y={4} width={width} height={height} rx={6} fill="rgba(0,0,0,0.45)" />
          {/* Base frame */}
          <rect x={0} y={0} width={width} height={height} rx={6} fill="#3a332a" stroke={accent} strokeWidth={1.5} />
          {/* Backrest */}
          <rect x={4} y={3} width={width - 8} height={11} rx={4} fill="#5e5343" stroke="rgba(255,255,255,0.18)" strokeWidth={0.8} />
          {/* Left & right armrests */}
          <rect x={2} y={4} width={9} height={height - 8} rx={3} fill="#4d4437" />
          <rect x={width - 11} y={4} width={9} height={height - 8} rx={3} fill="#4d4437" />
          {/* 3 Plush seat cushions */}
          {[0, 1, 2].map((i) => {
            const cw = (width - 26) / 3;
            return (
              <rect
                key={i}
                x={12 + i * (cw + 1)}
                y={15}
                width={cw - 1}
                height={height - 19}
                rx={3}
                fill="#dfd5c3"
                stroke="#b8ab95"
                strokeWidth={0.8}
              />
            );
          })}
          {/* Gold accent throw pillows */}
          <rect x={14} y={12} width={12} height={9} rx={3} fill="#C6A66B" transform="rotate(-12 20 16)" />
          <rect x={width - 26} y={12} width={12} height={9} rx={3} fill="#C6A66B" transform={`rotate(12 ${width - 20} 16)`} />
        </g>
      );

    case 'bed':
      return (
        <g>
          {/* Drop shadow */}
          <rect x={4} y={5} width={width} height={height} rx={4} fill="rgba(0,0,0,0.48)" />
          {/* Bed wood/gold frame */}
          <rect x={0} y={0} width={width} height={height} rx={3} fill="#382e23" stroke={accent} strokeWidth={1.6} />
          {/* Upholstered headboard */}
          <rect x={0} y={0} width={width} height={9} rx={2} fill="#C6A66B" />
          {/* Crisp white mattress / sheet */}
          <rect x={4} y={10} width={width - 8} height={height - 14} rx={2} fill="#f4efe6" />
          {/* Folded duvet */}
          <rect x={4} y={32} width={width - 8} height={height - 36} rx={2} fill="#e6dfd2" stroke="#cfc6b4" strokeWidth={0.8} />
          {/* Luxury gold bed runner */}
          <rect x={4} y={height - 22} width={width - 8} height={14} fill="#b5945b" opacity={0.88} />
          {/* Two plush pillows */}
          <rect x={9} y={13} width={width / 2 - 12} height={15} rx={4} fill="#ffffff" stroke="#d4cbbd" strokeWidth={1} />
          <rect x={width / 2 + 3} y={13} width={width / 2 - 12} height={15} rx={4} fill="#ffffff" stroke="#d4cbbd" strokeWidth={1} />
        </g>
      );

    case 'dining':
      return (
        <g>
          {/* Chairs around table */}
          {[0.24, 0.5, 0.76].map((ratio) => (
            <g key={ratio}>
              <rect x={width * ratio - 8} y={0} width={16} height={10} rx={3} fill="#5c4f3e" stroke={accent} strokeWidth={0.9} />
              <rect x={width * ratio - 8} y={height - 10} width={16} height={10} rx={3} fill="#5c4f3e" stroke={accent} strokeWidth={0.9} />
            </g>
          ))}
          <rect x={0} y={height / 2 - 8} width={10} height={16} rx={3} fill="#5c4f3e" stroke={accent} strokeWidth={0.9} />
          <rect x={width - 10} y={height / 2 - 8} width={10} height={16} rx={3} fill="#5c4f3e" stroke={accent} strokeWidth={0.9} />
          {/* Table drop shadow */}
          <rect x={14} y={13} width={width - 24} height={height - 20} rx={4} fill="rgba(0,0,0,0.45)" />
          {/* Polished smoked oak tabletop */}
          <rect x={11} y={10} width={width - 22} height={height - 20} rx={4} fill="#6b4e34" stroke={accent} strokeWidth={1.6} />
          {/* Wood grain sheen */}
          <line x1={16} y1={height / 2} x2={width - 16} y2={height / 2} stroke="rgba(255,255,255,0.12)" strokeWidth={1} />
          {/* Centerpiece gold bowl */}
          <circle cx={width / 2} cy={height / 2} r={6} fill="#C6A66B" stroke="#f5e1b0" strokeWidth={0.9} />
          <circle cx={width / 2} cy={height / 2} r={2.5} fill="#547a58" />
        </g>
      );

    case 'island':
      return (
        <g>
          {/* Shadow */}
          <rect x={3} y={4} width={width} height={height} rx={2} fill="rgba(0,0,0,0.45)" />
          {/* Marble monolith slab */}
          <rect x={0} y={0} width={width} height={height} rx={2} fill="#dcd6ca" stroke={accent} strokeWidth={1.6} />
          {/* Subtle marble veining */}
          <path d={`M 8 8 Q 35 20 68 10 T ${width - 8} 32`} fill="none" stroke="rgba(90,82,70,0.22)" strokeWidth={1.2} />
          {/* Stainless steel sink */}
          <rect x={10} y={7} width={28} height={height - 14} rx={2} fill="#46494c" stroke="#9ea3a8" strokeWidth={1.2} />
          <circle cx={24} cy={height / 2} r={2.5} fill="#1b1c1e" />
          <rect x={22} y={4} width={4} height={8} rx={1} fill="#C6A66B" />
          {/* Black glass induction cooktop */}
          <rect x={width - 48} y={6} width={38} height={height - 12} rx={2} fill="#141416" stroke="#3c3c40" strokeWidth={1} />
          <circle cx={width - 37} cy={height / 2 - 7} r={4.5} fill="none" stroke="#C6A66B" strokeWidth={1.1} />
          <circle cx={width - 37} cy={height / 2 + 7} r={4} fill="none" stroke="#C6A66B" strokeWidth={1.1} />
          <circle cx={width - 21} cy={height / 2 - 7} r={4} fill="none" stroke="#C6A66B" strokeWidth={1.1} />
          <circle cx={width - 21} cy={height / 2 + 7} r={5} fill="none" stroke="#C6A66B" strokeWidth={1.1} />
        </g>
      );

    case 'stairs': {
      const steps = 9;
      const stepH = height / steps;
      return (
        <g>
          <rect x={3} y={4} width={width} height={height} fill="rgba(0,0,0,0.45)" />
          <rect x={0} y={0} width={width} height={height} fill="#363129" stroke={accent} strokeWidth={1.6} />
          {Array.from({ length: steps }).map((_, idx) => {
            const lightness = 0.22 + (idx / steps) * 0.35;
            return (
              <rect
                key={idx}
                x={2}
                y={idx * stepH + 1}
                width={width - 4}
                height={stepH - 1.5}
                fill={`rgba(198, 166, 107, ${lightness.toFixed(2)})`}
                stroke="rgba(11,11,10,0.45)"
                strokeWidth={0.8}
              />
            );
          })}
          {/* Brushed gold handrails */}
          <line x1={3} y1={0} x2={3} y2={height} stroke="#f5e1b0" strokeWidth={2.2} />
          <line x1={width - 3} y1={0} x2={width - 3} y2={height} stroke="#f5e1b0" strokeWidth={2.2} />
          {/* Ascent arrow */}
          <line x1={width / 2} y1={height - 12} x2={width / 2} y2={14} stroke="#FFFFFF" strokeWidth={1.4} />
          <polyline
            points={`${width / 2 - 6},22 ${width / 2},14 ${width / 2 + 6},22`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={1.4}
          />
        </g>
      );
    }

    case 'column':
      return (
        <g>
          <rect x={3} y={3} width={width} height={height} fill="rgba(0,0,0,0.5)" />
          <rect x={0} y={0} width={width} height={height} fill="#d6cfc2" stroke={accent} strokeWidth={2} />
          <rect x={4} y={4} width={width - 8} height={height - 8} fill="#a89e8c" />
          <circle cx={width / 2} cy={height / 2} r={3} fill="#C6A66B" />
        </g>
      );

    case 'armchair':
      return (
        <g>
          <rect x={3} y={4} width={width} height={height} rx={8} fill="rgba(0,0,0,0.45)" />
          <rect x={0} y={0} width={width} height={height} rx={8} fill="#4a4033" stroke={accent} strokeWidth={1.4} />
          <rect x={5} y={4} width={width - 10} height={9} rx={4} fill="#665846" />
          <rect x={6} y={13} width={width - 12} height={height - 18} rx={4} fill="#e3d9c6" />
        </g>
      );

    case 'tree': {
      const r = width / 2;
      return (
        <g>
          {/* Soft ground shadow */}
          <circle cx={r + 4} cy={r + 5} r={r - 2} fill="rgba(0,0,0,0.42)" />
          {/* Outer foliage crown */}
          <circle cx={r} cy={r} r={r - 2} fill="#396640" stroke="#7eb584" strokeWidth={1.3} />
          {/* Organic leaf clusters */}
          <circle cx={r - 7} cy={r - 5} r={r * 0.48} fill="#4c8254" opacity={0.9} />
          <circle cx={r + 7} cy={r - 4} r={r * 0.44} fill="#589460" opacity={0.85} />
          <circle cx={r} cy={r + 6} r={r * 0.46} fill="#44784b" opacity={0.85} />
          <circle cx={r - 2} cy={r - 2} r={r * 0.3} fill="#76b57e" opacity={0.8} />
          {/* Trunk center dot */}
          <circle cx={r} cy={r} r={2.5} fill="#5c422a" />
        </g>
      );
    }

    default:
      return <rect x={0} y={0} width={width} height={height} fill="#3a332a" stroke={accent} strokeWidth={1.5} />;
  }
}
