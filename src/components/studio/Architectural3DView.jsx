import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Eye,
  EyeOff,
  Minus,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { PIXELS_PER_METER } from '../../data/studioTemplates';

const FLOOR_THEMES = {
  basalt: {
    base: '#2b2b29',
    pattern: 'rgba(255,255,255,0.06)',
    side: '#191917',
    wallOuter: '#353430',
    wallInner: '#47453f',
    wallTop: '#C6A66B',
  },
  travertine: {
    base: '#8c785c',
    pattern: 'rgba(255,245,225,0.12)',
    side: '#5e4f3b',
    wallOuter: '#b8a487',
    wallInner: '#d4c3aa',
    wallTop: '#e6d7be',
  },
  oak: {
    base: '#7a5738',
    pattern: 'rgba(40,22,10,0.22)',
    side: '#4d3521',
    wallOuter: '#9e886c',
    wallInner: '#cbb99e',
    wallTop: '#e3d5bd',
  },
  marble: {
    base: '#222326',
    pattern: 'rgba(255,255,255,0.1)',
    side: '#141416',
    wallOuter: '#3c3b38',
    wallInner: '#52504b',
    wallTop: '#C6A66B',
  },
  water: {
    base: '#1e7898',
    pattern: 'rgba(175,235,255,0.25)',
    side: '#114d63',
    wallOuter: '#5e5b52',
    wallInner: '#78746a',
    wallTop: '#C6A66B',
    lowWall: true,
  },
  garden: {
    base: '#38633e',
    pattern: 'rgba(165,220,165,0.16)',
    side: '#234027',
    wallOuter: '#70685b',
    wallInner: '#8a8172',
    wallTop: '#C6A66B',
    lowWall: true,
  },
};

function hexToRgb(hex) {
  const clean = (hex || '#C6A66B').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [198, 166, 107];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function shadeRgb(hex, intensity) {
  const [r, g, b] = hexToRgb(hex);
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v * intensity)));
  return `rgb(${clamp(r)}, ${clamp(g)}, ${clamp(b)})`;
}

// Compute unit surface normal of polygon (p0, p1, p2)
function computeNormal(p0, p1, p2) {
  const ux = p1.x - p0.x;
  const uy = p1.y - p0.y;
  const uz = p1.z - p0.z;
  const vx = p2.x - p0.x;
  const vy = p2.y - p0.y;
  const vz = p2.z - p0.z;
  const nx = uy * vz - uz * vy;
  const ny = uz * vx - ux * vz;
  const nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz) || 1;
  return { x: nx / len, y: ny / len, z: nz / len };
}

// Build a shaded 3D box (6 faces, outward normals)
function makeBox({
  cx,
  cy,
  z0,
  z1,
  w,
  d,
  rot = 0,
  topColor,
  sideColor,
  edgeColor = 'rgba(11,11,10,0.45)',
  alpha = 1,
  layer = 1,
}) {
  const hw = w / 2;
  const hd = d / 2;
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);

  const corners = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ];

  const b = corners.map(([lx, ly]) => ({
    x: cx + lx * cos - ly * sin,
    y: cy + lx * sin + ly * cos,
    z: z0,
  }));

  const t = corners.map(([lx, ly]) => ({
    x: cx + lx * cos - ly * sin,
    y: cy + lx * sin + ly * cos,
    z: z1,
  }));

  return [
    // Top cap
    { pts: [t[0], t[1], t[2], t[3]], baseColor: topColor, edge: edgeColor, alpha, layer, isTop: true },
    // 4 vertical walls (ordered counter-clockwise from outside)
    { pts: [b[0], b[1], t[1], t[0]], baseColor: sideColor, edge: edgeColor, alpha, layer, isTop: false },
    { pts: [b[1], b[2], t[2], t[1]], baseColor: sideColor, edge: edgeColor, alpha, layer, isTop: false },
    { pts: [b[2], b[3], t[3], t[2]], baseColor: sideColor, edge: edgeColor, alpha, layer, isTop: false },
    { pts: [b[3], b[0], t[0], t[3]], baseColor: sideColor, edge: edgeColor, alpha, layer, isTop: false },
  ];
}

// Build a vertical wall segment between (x1, y1) and (x2, y2)
function makeWallSegment({ x1, y1, x2, y2, z0, z1, thickness, topColor, sideColor, edgeColor, alpha = 1 }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) return [];
  const angle = Math.atan2(y2 - y1, x2 - x1);
  return makeBox({
    cx: (x1 + x2) / 2,
    cy: (y1 + y2) / 2,
    z0,
    z1,
    w: len + thickness * 0.5,
    d: thickness,
    rot: angle,
    topColor,
    sideColor,
    edgeColor,
    alpha,
    layer: 2,
  });
}

export default function Architectural3DView({
  elements,
  canvasW,
  canvasH,
  projectTitle,
  isFullscreen,
}) {
  /** @type {import('react').RefObject<HTMLCanvasElement>} */
  const canvasRef = useRef(null);
  /** @type {import('react').RefObject<HTMLDivElement>} */
  const containerRef = useRef(null);

  // Classic 3/4 architectural dollhouse angle
  const [yaw, setYaw] = useState(-0.72);
  const [pitch, setPitch] = useState(0.58); // ~33 deg elevation — shows tall walls AND interior!
  const [zoom3D, setZoom3D] = useState(1.0);
  const [wallHeightMeters, setWallHeightMeters] = useState(3.0);
  const [autoRotate, setAutoRotate] = useState(false);
  const [lightMode, setLightMode] = useState('studio'); // Bright luxury architectural studio default!
  const [showLabels, setShowLabels] = useState(false);
  const [viewportTick, setViewportTick] = useState(0);

  /** @type {import('react').MutableRefObject<{ x: number; y: number; yaw: number; pitch: number } | null>} */
  const dragRef = useRef(null);

  useEffect(() => {
    const onResize = () => setViewportTick((t) => t + 1);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Compute bounding box & center so model always fits nicely and fills the screen
  const bounds = useMemo(() => {
    const xs = [];
    const ys = [];
    for (const el of elements) {
      if (el.kind === 'room' || el.kind === 'furniture') {
        xs.push(el.x, el.x + el.width);
        ys.push(el.y, el.y + el.height);
      } else if (el.kind === 'wall' || el.kind === 'dimension') {
        xs.push(el.x1, el.x2);
        ys.push(el.y1, el.y2);
      } else if (el.kind === 'door' || el.kind === 'window' || el.kind === 'text') {
        xs.push(el.x);
        ys.push(el.y);
      }
    }
    if (xs.length === 0) {
      return { cx: canvasW / 2, cy: canvasH / 2, span: 650, minX: 200, maxX: 840, minY: 150, maxY: 550 };
    }
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return {
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
      span: Math.max(320, Math.hypot(maxX - minX, maxY - minY)),
      minX,
      maxX,
      minY,
      maxY,
    };
  }, [elements, canvasW, canvasH]);

  // Auto-orbit turntable
  useEffect(() => {
    if (!autoRotate) return undefined;
    let raf = 0;
    const tick = () => {
      setYaw((prev) => prev + 0.0055);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoRotate]);

  // Main 3D Render Pipeline
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = container.clientWidth || 1100;
    const height = container.clientHeight || 620;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Atmospheric Architectural Studio Backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    if (lightMode === 'studio') {
      bg.addColorStop(0, '#1e1d1a');
      bg.addColorStop(0.55, '#131210');
      bg.addColorStop(1, '#090908');
    } else {
      bg.addColorStop(0, '#0f131b');
      bg.addColorStop(0.55, '#0c0d11');
      bg.addColorStop(1, '#060606');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle warm spotlight halo behind the architectural model
    const halo = ctx.createRadialGradient(width * 0.5, height * 0.48, 20, width * 0.5, height * 0.5, width * 0.45);
    halo.addColorStop(0, lightMode === 'studio' ? 'rgba(198,166,107,0.16)' : 'rgba(198,166,107,0.11)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    const wallH = wallHeightMeters * (PIXELS_PER_METER * 0.85);

    // Camera coordinate basis (Right-handed, +Z is UP!)
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    // Auto-fit scale based on building span & viewport size
    const fitScale = (Math.min(width, height) * 0.82) / bounds.span;
    const scaleFactor = fitScale * zoom3D;
    const camDist = 1800;

    const project = (pt) => {
      const dx = pt.x - bounds.cx;
      const dy = pt.y - bounds.cy;
      const dz = pt.z;

      // Rotate horizontally around Z (yaw)
      const rx = dx * cosY - dy * sinY;
      const ry = dx * sinY + dy * cosY;

      // View-space coordinates (camera looking down at angle `pitch` from +ry)
      const viewY = ry * sinP - dz * cosP; // screen vertical (downward)
      const viewDepth = ry * cosP + dz * sinP; // positive = closer to camera

      const persp = camDist / Math.max(450, camDist - viewDepth * 0.65);

      return {
        sx: width / 2 + rx * scaleFactor * persp,
        sy: height * 0.56 + viewY * scaleFactor * persp,
        depth: viewDepth,
      };
    };

    // Normalized sunlight direction for realistic Lambertian shading
    const sunDir = lightMode === 'studio'
      ? { x: 0.48, y: -0.58, z: 0.66 }
      : { x: -0.42, y: -0.52, z: 0.74 };

    // 2. Draw 3D Architectural Base Plinth (Museum Model Board)
    const pad = 70;
    const plinthW = bounds.maxX - bounds.minX + pad * 2;
    const plinthD = bounds.maxY - bounds.minY + pad * 2;

    // Soft cast shadow under plinth
    const shadowPts = [
      { x: bounds.cx - plinthW / 2 - 14, y: bounds.cy - plinthD / 2 - 14, z: -18 },
      { x: bounds.cx + plinthW / 2 + 14, y: bounds.cy - plinthD / 2 - 14, z: -18 },
      { x: bounds.cx + plinthW / 2 + 14, y: bounds.cy + plinthD / 2 + 14, z: -18 },
      { x: bounds.cx - plinthW / 2 - 14, y: bounds.cy + plinthD / 2 + 14, z: -18 },
    ].map(project);
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.filter = 'blur(14px)';
    ctx.beginPath();
    shadowPts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const plinthFaces = makeBox({
      cx: bounds.cx,
      cy: bounds.cy,
      z0: -16,
      z1: 0,
      w: plinthW,
      d: plinthD,
      topColor: lightMode === 'studio' ? '#1c1b18' : '#121318',
      sideColor: '#0e0e0c',
      edgeColor: 'rgba(198,166,107,0.35)',
      layer: 0,
    });

    const drawFaces = (facesList) => {
      const enriched = facesList.map((face) => {
        const pts2d = face.pts.map(project);
        // Depth sort by average viewDepth (smaller = farther away, drawn first)
        const avgDepth = pts2d.reduce((acc, p) => acc + p.depth, 0) / pts2d.length;
        const normal = computeNormal(face.pts[0], face.pts[1], face.pts[2]);
        // Ensure upward/outward lighting consistency
        const dot = Math.abs(normal.x * sunDir.x + normal.y * sunDir.y + normal.z * sunDir.z);
        const ambient = lightMode === 'studio' ? 0.58 : 0.44;
        const diffuse = face.isTop ? 0.52 : 0.48;
        const intensity = Math.min(1.18, ambient + dot * diffuse);
        return { ...face, pts2d, avgDepth, fillStyle: shadeRgb(face.baseColor, intensity) };
      });

      enriched.sort((a, b) => a.avgDepth - b.avgDepth);

      for (const f of enriched) {
        ctx.save();
        ctx.globalAlpha = f.alpha ?? 1;
        ctx.beginPath();
        f.pts2d.forEach((p, i) => (i === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
        ctx.closePath();
        ctx.fillStyle = f.fillStyle;
        ctx.fill();
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = f.edge;
        ctx.stroke();
        ctx.restore();
      }
    };

    // Render Plinth
    drawFaces(plinthFaces);

    // Subtle Grid Lines on Top of Plinth
    ctx.save();
    ctx.strokeStyle = 'rgba(198, 166, 107, 0.1)';
    ctx.lineWidth = 0.8;
    const step = 40;
    const startX = Math.floor((bounds.cx - plinthW / 2) / step) * step;
    const endX = Math.ceil((bounds.cx + plinthW / 2) / step) * step;
    const startY = Math.floor((bounds.cy - plinthD / 2) / step) * step;
    const endY = Math.ceil((bounds.cy + plinthD / 2) / step) * step;
    for (let x = startX; x <= endX; x += step) {
      const a = project({ x, y: bounds.cy - plinthD / 2, z: 0.4 });
      const b = project({ x, y: bounds.cy + plinthD / 2, z: 0.4 });
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }
    for (let y = startY; y <= endY; y += step) {
      const a = project({ x: bounds.cx - plinthW / 2, y, z: 0.4 });
      const b = project({ x: bounds.cx + plinthW / 2, y, z: 0.4 });
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Render Room Floors with Architectural Tile / Wood / Water Texture Lines
    const roomFloorFaces = [];
    const structuralFaces = [];
    const labelsToDraw = [];

    for (const el of elements) {
      if (el.kind === 'room') {
        const theme = FLOOR_THEMES[el.material] || FLOOR_THEMES.travertine;
        const slabH = el.material === 'water' ? 4 : 8;

        roomFloorFaces.push(
          ...makeBox({
            cx: el.x + el.width / 2,
            cy: el.y + el.height / 2,
            z0: 0,
            z1: slabH,
            w: el.width,
            d: el.height,
            topColor: theme.base,
            sideColor: theme.side,
            edgeColor: 'rgba(198,166,107,0.45)',
            alpha: el.material === 'water' ? 0.88 : 1,
            layer: 1,
          })
        );

        // AUTOMATICALLY EXTRUDE REAL 3D WALLS AROUND EVERY ROOM!
        // Garden/Water get sleek low architectural parapet walls; interior rooms get full architectural walls!
        const rWallH = theme.lowWall ? Math.min(28, wallH * 0.25) : wallH * 0.82;
        const rWallThick = theme.lowWall ? 6 : 8;
        const wallTopCol = theme.wallTop;
        const wallSideCol = theme.wallOuter;

        // 4 perimeter walls of the room
        structuralFaces.push(
          ...makeWallSegment({
            x1: el.x,
            y1: el.y,
            x2: el.x + el.width,
            y2: el.y,
            z0: slabH,
            z1: slabH + rWallH,
            thickness: rWallThick,
            topColor: wallTopCol,
            sideColor: wallSideCol,
            edgeColor: 'rgba(11,11,10,0.4)',
          }),
          ...makeWallSegment({
            x1: el.x + el.width,
            y1: el.y,
            x2: el.x + el.width,
            y2: el.y + el.height,
            z0: slabH,
            z1: slabH + rWallH,
            thickness: rWallThick,
            topColor: wallTopCol,
            sideColor: wallSideCol,
            edgeColor: 'rgba(11,11,10,0.4)',
          }),
          ...makeWallSegment({
            x1: el.x + el.width,
            y1: el.y + el.height,
            x2: el.x,
            y2: el.y + el.height,
            z0: slabH,
            z1: slabH + rWallH,
            thickness: rWallThick,
            topColor: wallTopCol,
            sideColor: wallSideCol,
            edgeColor: 'rgba(11,11,10,0.4)',
          }),
          ...makeWallSegment({
            x1: el.x,
            y1: el.y + el.height,
            x2: el.x,
            y2: el.y,
            z0: slabH,
            z1: slabH + rWallH,
            thickness: rWallThick,
            topColor: wallTopCol,
            sideColor: wallSideCol,
            edgeColor: 'rgba(11,11,10,0.4)',
          })
        );

        labelsToDraw.push({
          text: el.label,
          pt: { x: el.x + el.width / 2, y: el.y + el.height / 2, z: slabH + rWallH + 18 },
        });
      }
    }

    // Draw all room floor slabs first
    drawFaces(roomFloorFaces);

    // Draw subtle architectural floor textures (tile lines / wood planks / water ripples)
    for (const el of elements) {
      if (el.kind !== 'room') continue;
      const theme = FLOOR_THEMES[el.material] || FLOOR_THEMES.travertine;
      const zFloor = (el.material === 'water' ? 4 : 8) + 0.5;
      ctx.save();
      ctx.strokeStyle = theme.pattern;
      ctx.lineWidth = 1;
      const tileStep = el.material === 'oak' ? 16 : 36;
      for (let gx = el.x + tileStep; gx < el.x + el.width; gx += tileStep) {
        const p1 = project({ x: gx, y: el.y + 4, z: zFloor });
        const p2 = project({ x: gx, y: el.y + el.height - 4, z: zFloor });
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }
      if (el.material !== 'oak') {
        for (let gy = el.y + tileStep; gy < el.y + el.height; gy += tileStep) {
          const p1 = project({ x: el.x + 4, y: gy, z: zFloor });
          const p2 = project({ x: el.x + el.width - 4, y: gy, z: zFloor });
          ctx.beginPath();
          ctx.moveTo(p1.sx, p1.sy);
          ctx.lineTo(p2.sx, p2.sy);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 4. Collect Custom Walls, Doors, Windows, and Detailed 3D Furniture
    for (const el of elements) {
      if (el.kind === 'wall') {
        const isGold = el.color === '#C6A66B' || el.color === '#9E814D';
        structuralFaces.push(
          ...makeWallSegment({
            x1: el.x1,
            y1: el.y1,
            x2: el.x2,
            y2: el.y2,
            z0: 0,
            z1: wallH,
            thickness: Math.max(9, el.thickness || 8),
            topColor: isGold ? '#D9BF8E' : '#EAE6DF',
            sideColor: isGold ? '#9c8150' : '#aba498',
            edgeColor: 'rgba(11,11,10,0.45)',
          })
        );
      } else if (el.kind === 'door') {
        const s = el.size || 48;
        const rot = ((el.rotation || 0) * Math.PI) / 180;
        const doorH = Math.min(wallH * 0.85, 84);
        structuralFaces.push(
          ...makeBox({
            cx: el.x + (Math.cos(rot + Math.PI / 2) * s) / 2,
            cy: el.y + (Math.sin(rot + Math.PI / 2) * s) / 2,
            z0: 8,
            z1: doorH,
            w: 6,
            d: s,
            rot: rot + 0.55,
            topColor: '#e0c693',
            sideColor: '#9e7c44',
            edgeColor: '#C6A66B',
          })
        );
      } else if (el.kind === 'window') {
        const s = el.size || 88;
        const rot = ((el.rotation || 0) * Math.PI) / 180;
        structuralFaces.push(
          ...makeBox({
            cx: el.x + (Math.cos(rot) * s) / 2,
            cy: el.y + (Math.sin(rot) * s) / 2,
            z0: 26,
            z1: Math.min(wallH * 0.9, 98),
            w: s,
            d: 8,
            rot,
            topColor: '#9ce0f7',
            sideColor: '#56b5d6',
            edgeColor: '#d0f2ff',
            alpha: 0.62,
          })
        );
      } else if (el.kind === 'furniture') {
        const cx = el.x + el.width / 2;
        const cy = el.y + el.height / 2;
        const rot = ((el.rotation || 0) * Math.PI) / 180;
        const z0 = 8;

        if (el.furnitureType === 'column') {
          structuralFaces.push(
            ...makeBox({
              cx,
              cy,
              z0: 0,
              z1: wallH,
              w: el.width,
              d: el.height,
              rot,
              topColor: '#C6A66B',
              sideColor: '#d4cfc5',
              edgeColor: 'rgba(11,11,10,0.45)',
            })
          );
        } else if (el.furnitureType === 'stairs') {
          const steps = 8;
          const stepD = el.height / steps;
          for (let i = 0; i < steps; i++) {
            const offsetY = -el.height / 2 + stepD * (i + 0.5);
            structuralFaces.push(
              ...makeBox({
                cx: cx - offsetY * Math.sin(rot),
                cy: cy + offsetY * Math.cos(rot),
                z0,
                z1: z0 + ((steps - i) / steps) * (wallH * 0.78),
                w: el.width,
                d: stepD,
                rot,
                topColor: '#d9c39a',
                sideColor: '#8c7754',
                edgeColor: 'rgba(11,11,10,0.5)',
              })
            );
          }
        } else if (el.furnitureType === 'tree') {
          // Trunk
          structuralFaces.push(
            ...makeBox({
              cx,
              cy,
              z0,
              z1: z0 + 36,
              w: 9,
              d: 9,
              topColor: '#7a593a',
              sideColor: '#573d26',
              edgeColor: 'rgba(0,0,0,0.4)',
            })
          );
          // Multi-tier architectural canopy
          structuralFaces.push(
            ...makeBox({
              cx,
              cy,
              z0: z0 + 32,
              z1: z0 + 62,
              w: el.width * 0.92,
              d: el.height * 0.92,
              rot: 0.3,
              topColor: '#5e9665',
              sideColor: '#3d6943',
              edgeColor: '#8AB88F',
              alpha: 0.94,
            }),
            ...makeBox({
              cx,
              cy,
              z0: z0 + 58,
              z1: z0 + 78,
              w: el.width * 0.56,
              d: el.height * 0.56,
              rot: 0.8,
              topColor: '#78b37f',
              sideColor: '#4c7d52',
              edgeColor: '#a2d4a7',
              alpha: 0.96,
            })
          );
        } else if (el.furnitureType === 'bed') {
          // Bed frame + crisp ivory mattress
          structuralFaces.push(
            ...makeBox({
              cx,
              cy,
              z0,
              z1: z0 + 18,
              w: el.width,
              d: el.height,
              rot,
              topColor: '#f0ebe1',
              sideColor: '#9c9385',
              edgeColor: 'rgba(11,11,10,0.35)',
            })
          );
          // Headboard
          const hbOff = -el.height / 2 + 5;
          structuralFaces.push(
            ...makeBox({
              cx: cx - hbOff * Math.sin(rot),
              cy: cy + hbOff * Math.cos(rot),
              z0,
              z1: z0 + 42,
              w: el.width,
              d: 8,
              rot,
              topColor: '#C6A66B',
              sideColor: '#7d6338',
              edgeColor: 'rgba(11,11,10,0.45)',
            })
          );
          // Pillows
          const pilOff = -el.height / 2 + 18;
          structuralFaces.push(
            ...makeBox({
              cx: cx - pilOff * Math.sin(rot),
              cy: cy + pilOff * Math.cos(rot),
              z0: z0 + 18,
              z1: z0 + 25,
              w: el.width * 0.78,
              d: 14,
              rot,
              topColor: '#ffffff',
              sideColor: '#d9d4c7',
              edgeColor: 'rgba(11,11,10,0.25)',
            })
          );
        } else if (el.furnitureType === 'sofa') {
          // Seat base
          structuralFaces.push(
            ...makeBox({
              cx,
              cy,
              z0,
              z1: z0 + 16,
              w: el.width,
              d: el.height,
              rot,
              topColor: '#d6ccb8',
              sideColor: '#8c816f',
              edgeColor: 'rgba(11,11,10,0.35)',
            })
          );
          // Backrest
          const backOff = -el.height / 2 + 6;
          structuralFaces.push(
            ...makeBox({
              cx: cx - backOff * Math.sin(rot),
              cy: cy + backOff * Math.cos(rot),
              z0: z0 + 16,
              z1: z0 + 30,
              w: el.width,
              d: 11,
              rot,
              topColor: '#e6decb',
              sideColor: '#9e927f',
              edgeColor: 'rgba(11,11,10,0.35)',
            })
          );
        } else {
          // Dining, Island, Armchair
          const objH = el.furnitureType === 'island' ? 34 : el.furnitureType === 'dining' ? 28 : 22;
          structuralFaces.push(
            ...makeBox({
              cx,
              cy,
              z0,
              z1: z0 + objH,
              w: el.width,
              d: el.height,
              rot,
              topColor: el.furnitureType === 'island' ? '#d9d3c7' : '#bfa373',
              sideColor: el.furnitureType === 'island' ? '#524e47' : '#6e5835',
              edgeColor: 'rgba(11,11,10,0.45)',
            })
          );
        }
      }
    }

    // Draw all depth-sorted 3D Walls, Doors, Windows & Furniture!
    drawFaces(structuralFaces);

    // 5. Optional Clean Room Labels (toggleable so 3D render stays ultra-clean)
    if (showLabels) {
      ctx.font = '500 11px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      for (const lbl of labelsToDraw) {
        const p = project(lbl.pt);
        const tw = ctx.measureText(lbl.text).width + 16;
        ctx.fillStyle = 'rgba(11, 11, 10, 0.82)';
        ctx.strokeStyle = 'rgba(198, 166, 107, 0.65)';
        ctx.lineWidth = 1;
        ctx.fillRect(p.sx - tw / 2, p.sy - 10, tw, 20);
        ctx.strokeRect(p.sx - tw / 2, p.sy - 10, tw, 20);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(lbl.text, p.sx, p.sy + 4);
      }
    }
  }, [
    elements,
    yaw,
    pitch,
    zoom3D,
    wallHeightMeters,
    lightMode,
    showLabels,
    bounds.cx,
    bounds.cy,
    bounds.span,
    bounds.minX,
    bounds.maxX,
    bounds.minY,
    bounds.maxY,
    isFullscreen,
    viewportTick,
  ]);

  const handlePointerDown = (e) => {
    setAutoRotate(false);
    dragRef.current = { x: e.clientX, y: e.clientY, yaw, pitch };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setYaw(dragRef.current.yaw + dx * 0.008);
    setPitch(Math.max(0.22, Math.min(1.42, dragRef.current.pitch + dy * 0.007)));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    setZoom3D((z) => Math.max(0.55, Math.min(2.2, +(z - e.deltaY * 0.001).toFixed(2))));
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex-1 overflow-hidden bg-[#090908] ${
        isFullscreen ? 'min-h-0' : 'min-h-[68vh]'
      }`}
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onWheel={handleWheel}
        className="block h-full w-full cursor-grab touch-none active:cursor-grabbing"
      />

      {/* Top-Left Architectural Maquette Badge */}
      <div className="pointer-events-none absolute left-4 top-4 border border-gold/40 bg-obsidian/80 px-3.5 py-2 backdrop-blur-md">
        <p className="text-[10px] uppercase tracking-editorial text-gold">
          3D Architectural Render
        </p>
        <p className="mt-0.5 font-serif text-sm text-ivory">{projectTitle}</p>
      </div>

      {/* Top-Right Hint */}
      <div className="pointer-events-none absolute right-4 top-4 hidden border border-obsidian-border bg-obsidian/75 px-3 py-1.5 text-[11px] text-ivory-muted backdrop-blur-md sm:block">
        Drag to orbit 360° · Scroll to zoom
      </div>

      {/* Bottom Floating 3D Controls */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 border border-gold/40 bg-obsidian/92 px-3.5 py-2 text-xs text-ivory-soft shadow-2xl backdrop-blur-xl">
        <button
          type="button"
          onClick={() => {
            setYaw(-0.72);
            setPitch(0.58);
            setZoom3D(1.0);
          }}
          className="inline-flex items-center gap-1 border border-obsidian-border px-2.5 py-1.5 text-[11px] hover:border-gold hover:text-gold"
        >
          <Compass className="h-3.5 w-3.5 text-gold" />
          3/4 View
        </button>

        <button
          type="button"
          onClick={() => {
            setYaw(0);
            setPitch(0.32);
          }}
          className="border border-obsidian-border px-2.5 py-1.5 text-[11px] hover:border-gold hover:text-gold"
        >
          Front
        </button>

        <button
          type="button"
          onClick={() => {
            setPitch(1.32);
          }}
          className="border border-obsidian-border px-2.5 py-1.5 text-[11px] hover:border-gold hover:text-gold"
        >
          Top
        </button>

        <button
          type="button"
          onClick={() => setAutoRotate((r) => !r)}
          className={`inline-flex items-center gap-1 border px-2.5 py-1.5 text-[11px] ${
            autoRotate
              ? 'border-gold bg-gold font-medium text-obsidian'
              : 'border-obsidian-border hover:border-gold hover:text-gold'
          }`}
        >
          {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          360°
        </button>

        <button
          type="button"
          onClick={() => setShowLabels((l) => !l)}
          title="Show/Hide Room Labels"
          className={`inline-flex items-center gap-1 border px-2.5 py-1.5 text-[11px] ${
            showLabels
              ? 'border-gold/60 bg-gold/15 text-gold'
              : 'border-obsidian-border text-ivory-muted hover:text-ivory'
          }`}
        >
          {showLabels ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          Labels
        </button>

        <div className="flex items-center gap-2 border-l border-obsidian-border pl-2.5">
          <span className="text-[10px] uppercase tracking-wider text-ivory-muted">
            Wall: <strong className="text-gold">{wallHeightMeters.toFixed(1)}m</strong>
          </span>
          <input
            type="range"
            min={2.0}
            max={5.0}
            step={0.2}
            value={wallHeightMeters}
            onChange={(e) => setWallHeightMeters(Number(e.target.value))}
            aria-label="3D wall height in meters"
            className="w-20 accent-gold"
          />
        </div>

        <button
          type="button"
          onClick={() => setLightMode((m) => (m === 'studio' ? 'twilight' : 'studio'))}
          title="Switch Studio / Twilight Lighting"
          className="border border-obsidian-border p-1.5 text-gold hover:border-gold"
        >
          {lightMode === 'studio' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
        </button>

        <div className="flex items-center gap-1 border-l border-obsidian-border pl-2">
          <button
            type="button"
            onClick={() => setZoom3D((z) => Math.max(0.55, +(z - 0.15).toFixed(2)))}
            aria-label="Zoom out 3D"
            className="p-1 hover:text-gold"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setYaw(-0.72);
              setPitch(0.58);
              setZoom3D(1.0);
            }}
            aria-label="Reset 3D camera"
            className="p-1 hover:text-gold"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom3D((z) => Math.min(2.2, +(z + 0.15).toFixed(2)))}
            aria-label="Zoom in 3D"
            className="p-1 hover:text-gold"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
