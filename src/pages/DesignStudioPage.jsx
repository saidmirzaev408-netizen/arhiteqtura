import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Armchair,
  Box,
  Check,
  Copy,
  DoorOpen,
  Download,
  Eraser,
  Expand,
  Grid3X3,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  MousePointer2,
  Pencil,
  Plus,
  Redo2,
  RotateCw,
  Ruler,
  Save,
  SlidersHorizontal,
  Square,
  Trash2,
  Type,
  Undo2,
} from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import {
  DOOR_PRESETS,
  FURNITURE_CATALOG,
  GRID_SIZE,
  PIXELS_PER_METER,
  ROOM_MATERIALS,
  ROOM_PRESETS,
  STROKE_COLORS,
  STUDIO_TEMPLATES,
  WALL_PRESETS,
  WINDOW_PRESETS,
} from '../data/studioTemplates';
import FurnitureSymbol from '../components/studio/FurnitureSymbol';
import Architectural3DView from '../components/studio/Architectural3DView';
import CatalogThumbnail from '../components/studio/CatalogThumbnail';

const STORAGE_KEY = 'obsidian_cad_studio_v1';
const CANVAS_W = 1400;
const CANVAS_H = 820;

const TOOLS = [
  { id: 'wall', label: 'Wall', shortcut: 'W', icon: Minus },
  { id: 'room', label: 'Room', shortcut: 'R', icon: Square },
  { id: 'door', label: 'Door', shortcut: 'D', icon: DoorOpen },
  { id: 'window', label: 'Window', shortcut: 'N', icon: Maximize2 },
  { id: 'furniture', label: 'Furniture', shortcut: 'F', icon: Armchair },
  { id: 'sketch', label: 'Pen', shortcut: 'P', icon: Pencil },
  { id: 'dimension', label: 'Ruler', shortcut: 'M', icon: Ruler },
  { id: 'text', label: 'Text', shortcut: 'T', icon: Type },
  { id: 'select', label: 'Move / Edit', shortcut: 'V', icon: MousePointer2 },
  { id: 'erase', label: 'Erase', shortcut: 'E', icon: Eraser },
];

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function distMeters(x1, y1, x2, y2) {
  const px = Math.hypot(x2 - x1, y2 - y1);
  return (px / PIXELS_PER_METER).toFixed(2);
}

function getMaterialConfig(materialId) {
  return ROOM_MATERIALS.find((m) => m.id === materialId) || ROOM_MATERIALS[0];
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.elements)) {
        return {
          projectTitle: parsed.projectTitle || 'Custom Architectural Plan',
          elements: parsed.elements,
        };
      }
    }
  } catch {
    // Ignore corrupt storage
  }
  return {
    projectTitle: STUDIO_TEMPLATES.villaNoir.name,
    elements: STUDIO_TEMPLATES.villaNoir.elements,
  };
}

export default function DesignStudioPage() {
  usePageMeta(
    'Design Studio',
    'Draw your own architectural floor plans, walls, rooms, furniture, and preview in 3D isometric mode with OBSIDIAN Design Studio.'
  );

  const initial = useMemo(() => loadSavedState(), []);

  const [projectTitle, setProjectTitle] = useState(initial.projectTitle);
  const [elements, setElements] = useState(initial.elements);
  const [history, setHistory] = useState([initial.elements]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const [activeTool, setActiveTool] = useState('wall');
  const [selectedId, setSelectedId] = useState(null);
  const [viewMode, setViewMode] = useState('2d'); // '2d' | '3d'
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [orthoLock, setOrthoLock] = useState(true); // Auto straight walls!
  const [showGrid, setShowGrid] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInspector, setShowInspector] = useState(true);

  // Active drawing properties
  const [activeColor, setActiveColor] = useState('#C6A66B');
  const [activeMaterial, setActiveMaterial] = useState('travertine');
  const [activeRoomPreset, setActiveRoomPreset] = useState(ROOM_PRESETS[0]);
  const [activeWallPreset, setActiveWallPreset] = useState(WALL_PRESETS[0]);
  const [activeDoorPreset, setActiveDoorPreset] = useState(DOOR_PRESETS[0]);
  const [activeWindowPreset, setActiveWindowPreset] = useState(WINDOW_PRESETS[0]);
  const [wallThickness, setWallThickness] = useState(8);
  const [activeFurniture, setActiveFurniture] = useState('sofa');

  // Interaction states
  const [draft, setDraft] = useState(null);
  const [dragState, setDragState] = useState(null);
  const [resizeState, setResizeState] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, inside: false });
  const [savedToast, setSavedToast] = useState(false);

  const svgRef = useRef(null);

  const selectedElement = useMemo(
    () => elements.find((el) => el.id === selectedId) || null,
    [elements, selectedId]
  );

  const commitElements = useCallback(
    (nextElements) => {
      setElements(nextElements);
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        return [...sliced, nextElements].slice(-50);
      });
      setHistoryIndex((prev) => Math.min(prev + 1, 49));
    },
    [historyIndex]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    setElements(history[nextIdx]);
    setSelectedId(null);
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    setElements(history[nextIdx]);
    setSelectedId(null);
  }, [history, historyIndex]);

  // Auto-save
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ projectTitle, elements }));
    } catch {
      // Ignore storage quota errors
    }
  }, [projectTitle, elements]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      if (e.key === 'Escape') {
        setDraft(null);
        setSelectedId(null);
        if (isFullscreen) setIsFullscreen(false);
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
        return;
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        e.preventDefault();
        commitElements(elements.filter((el) => el.id !== selectedId));
        setSelectedId(null);
        return;
      }

      const key = e.key.toUpperCase();
      const matched = TOOLS.find((t) => t.shortcut === key);
      if (matched) {
        setActiveTool(matched.id);
        if (viewMode === '3d') setViewMode('2d');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commitElements, elements, handleRedo, handleUndo, isFullscreen, selectedId, viewMode]);

  const snap = useCallback(
    (val) => (snapEnabled ? Math.round(val / GRID_SIZE) * GRID_SIZE : Math.round(val)),
    [snapEnabled]
  );

  const getSvgCoords = useCallback(
    (e) => {
      const svg = svgRef.current;
      if (!svg) return { x: 0, y: 0, rawX: 0, rawY: 0 };
      const rect = svg.getBoundingClientRect();
      const scaleX = CANVAS_W / rect.width;
      const scaleY = CANVAS_H / rect.height;
      const rawX = Math.max(0, Math.min(CANVAS_W, (e.clientX - rect.left) * scaleX));
      const rawY = Math.max(0, Math.min(CANVAS_H, (e.clientY - rect.top) * scaleY));
      return {
        x: Math.max(0, Math.min(CANVAS_W, snap(rawX))),
        y: Math.max(0, Math.min(CANVAS_H, snap(rawY))),
        rawX,
        rawY,
      };
    },
    [snap]
  );

  // Ortho-constrain helper for straight architectural walls/rulers
  const applyOrtho = useCallback(
    (x1, y1, x2, y2, forceFree = false) => {
      if (!orthoLock || forceFree) return { x2, y2 };
      const dx = Math.abs(x2 - x1);
      const dy = Math.abs(y2 - y1);
      // Lock to horizontal or vertical unless clearly diagonal (within ~22 deg)
      if (dx > dy * 2.2) return { x2, y2: y1 };
      if (dy > dx * 2.2) return { x2: x1, y2 };
      return { x2, y2 };
    },
    [orthoLock]
  );

  // Pointer Down on Canvas
  const handleCanvasPointerDown = (e) => {
    if (viewMode === '3d') return;
    const pt = getSvgCoords(e);

    if (activeTool === 'select') {
      if (e.target === svgRef.current || e.target.dataset.canvasBg === 'true') {
        setSelectedId(null);
      }
      return;
    }

    if (activeTool === 'wall') {
      setDraft({
        id: createId('wall'),
        kind: 'wall',
        x1: pt.x,
        y1: pt.y,
        x2: pt.x,
        y2: pt.y,
        thickness: wallThickness,
        color: activeColor,
      });
      return;
    }

    if (activeTool === 'room') {
      setDraft({
        id: createId('room'),
        kind: 'room',
        startX: pt.x,
        startY: pt.y,
        x: pt.x,
        y: pt.y,
        width: 0,
        height: 0,
        label: activeRoomPreset?.label || 'New Space',
        material: activeMaterial,
        color: activeColor,
      });
      return;
    }

    if (activeTool === 'dimension') {
      setDraft({
        id: createId('dim'),
        kind: 'dimension',
        x1: pt.x,
        y1: pt.y,
        x2: pt.x,
        y2: pt.y,
        color: '#C6A66B',
      });
      return;
    }

    if (activeTool === 'sketch') {
      setDraft({
        id: createId('sketch'),
        kind: 'sketch',
        points: [{ x: pt.rawX, y: pt.rawY }],
        strokeWidth: 3,
        color: activeColor,
      });
      return;
    }

    if (activeTool === 'door') {
      const next = {
        id: createId('door'),
        kind: 'door',
        doorType: activeDoorPreset?.doorType || 'single',
        x: pt.x,
        y: pt.y,
        size: activeDoorPreset?.size || 48,
        rotation: 0,
        color: activeDoorPreset?.color || activeColor,
      };
      commitElements([...elements, next]);
      setSelectedId(next.id);
      return;
    }

    if (activeTool === 'window') {
      const next = {
        id: createId('win'),
        kind: 'window',
        x: pt.x,
        y: pt.y,
        size: activeWindowPreset?.size || 88,
        rotation: 0,
        color: activeWindowPreset?.color || '#7CC6DF',
      };
      commitElements([...elements, next]);
      setSelectedId(next.id);
      return;
    }

    if (activeTool === 'furniture') {
      const preset =
        FURNITURE_CATALOG.find((f) => f.type === activeFurniture) || FURNITURE_CATALOG[0];
      const next = {
        id: createId('furn'),
        kind: 'furniture',
        furnitureType: preset.type,
        x: snap(pt.x - preset.width / 2),
        y: snap(pt.y - preset.height / 2),
        width: preset.width,
        height: preset.height,
        rotation: 0,
        color: activeColor,
      };
      commitElements([...elements, next]);
      setSelectedId(next.id);
      return;
    }

    if (activeTool === 'text') {
      const textValue = window.prompt('Enter architectural label / note:', 'Living Pavilion');
      if (textValue && textValue.trim()) {
        const next = {
          id: createId('text'),
          kind: 'text',
          x: pt.x,
          y: pt.y,
          text: textValue.trim(),
          color: activeColor,
        };
        commitElements([...elements, next]);
        setSelectedId(next.id);
      }
    }
  };

  // Pointer Move on Canvas
  const handleCanvasPointerMove = (e) => {
    const pt = getSvgCoords(e);
    setCursorPos({ x: pt.x, y: pt.y, inside: true });

    if (resizeState && viewMode === '2d') {
      const nextW = Math.max(GRID_SIZE * 2, pt.x - resizeState.origin.x);
      const nextH = Math.max(GRID_SIZE * 2, pt.y - resizeState.origin.y);
      setElements((prev) =>
        prev.map((el) =>
          el.id === resizeState.id ? { ...el, width: nextW, height: nextH } : el
        )
      );
      return;
    }

    if (dragState && viewMode === '2d') {
      const dx = pt.x - dragState.startX;
      const dy = pt.y - dragState.startY;
      setElements((prev) =>
        prev.map((el) => {
          if (el.id !== dragState.id) return el;
          if (el.kind === 'wall' || el.kind === 'dimension') {
            return {
              ...el,
              x1: dragState.origin.x1 + dx,
              y1: dragState.origin.y1 + dy,
              x2: dragState.origin.x2 + dx,
              y2: dragState.origin.y2 + dy,
            };
          }
          if (el.kind === 'sketch') {
            return {
              ...el,
              points: dragState.origin.points.map((p) => ({ x: p.x + dx, y: p.y + dy })),
            };
          }
          return {
            ...el,
            x: dragState.origin.x + dx,
            y: dragState.origin.y + dy,
          };
        })
      );
      return;
    }

    if (!draft) return;

    if (draft.kind === 'wall' || draft.kind === 'dimension') {
      const { x2, y2 } = applyOrtho(draft.x1, draft.y1, pt.x, pt.y, e.altKey);
      setDraft((prev) => ({ ...prev, x2, y2 }));
    } else if (draft.kind === 'room') {
      const x = Math.min(draft.startX, pt.x);
      const y = Math.min(draft.startY, pt.y);
      const width = Math.abs(pt.x - draft.startX);
      const height = Math.abs(pt.y - draft.startY);
      setDraft((prev) => ({ ...prev, x, y, width, height }));
    } else if (draft.kind === 'sketch') {
      setDraft((prev) => ({
        ...prev,
        points: [...prev.points, { x: pt.rawX, y: pt.rawY }],
      }));
    }
  };

  // Pointer Up
  const handleCanvasPointerUp = () => {
    if (resizeState) {
      commitElements(elements);
      setResizeState(null);
      return;
    }

    if (dragState) {
      commitElements(elements);
      setDragState(null);
      return;
    }

    if (!draft) return;

    let shouldAdd = false;
    if (draft.kind === 'wall' || draft.kind === 'dimension') {
      shouldAdd = Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) >= 12;
    } else if (draft.kind === 'room') {
      shouldAdd = draft.width >= 20 && draft.height >= 20;
    } else if (draft.kind === 'sketch') {
      shouldAdd = draft.points.length >= 2;
    }

    if (shouldAdd) {
      const cleaned = { ...draft };
      delete cleaned.startX;
      delete cleaned.startY;
      commitElements([...elements, cleaned]);
      setSelectedId(cleaned.id);
    }

    setDraft(null);
  };

  const handleElementPointerDown = (e, el) => {
    if (viewMode === '3d') return;
    if (activeTool === 'erase') {
      e.stopPropagation();
      commitElements(elements.filter((item) => item.id !== el.id));
      if (selectedId === el.id) setSelectedId(null);
      return;
    }

    if (activeTool === 'select') {
      e.stopPropagation();
      setSelectedId(el.id);
      const pt = getSvgCoords(e);
      setDragState({
        id: el.id,
        startX: pt.x,
        startY: pt.y,
        origin: JSON.parse(JSON.stringify(el)),
      });
    }
  };

  const handleRoomResizeDown = (e, el) => {
    e.stopPropagation();
    setSelectedId(el.id);
    setResizeState({
      id: el.id,
      origin: JSON.parse(JSON.stringify(el)),
    });
  };

  // Inspector Updaters
  const updateSelected = (patch) => {
    if (!selectedId) return;
    commitElements(elements.map((el) => (el.id === selectedId ? { ...el, ...patch } : el)));
  };

  const duplicateSelected = () => {
    if (!selectedElement) return;
    const copy = JSON.parse(JSON.stringify(selectedElement));
    copy.id = createId(copy.kind);
    if (copy.kind === 'wall' || copy.kind === 'dimension') {
      copy.x1 += 20;
      copy.y1 += 20;
      copy.x2 += 20;
      copy.y2 += 20;
    } else if (copy.kind === 'sketch') {
      copy.points = copy.points.map((p) => ({ x: p.x + 20, y: p.y + 20 }));
    } else {
      copy.x += 20;
      copy.y += 20;
    }
    commitElements([...elements, copy]);
    setSelectedId(copy.id);
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    commitElements(elements.filter((el) => el.id !== selectedId));
    setSelectedId(null);
  };

  const loadTemplate = (key) => {
    const tpl = STUDIO_TEMPLATES[key];
    if (!tpl) return;
    setProjectTitle(tpl.name);
    commitElements(JSON.parse(JSON.stringify(tpl.elements)));
    setSelectedId(null);
  };

  // One-click quick-add helpers so users can drop named walls, rooms, doors, windows & furniture effortlessly
  const quickAddWall = (preset) => {
    const offset = (elements.length % 5) * 20;
    const cx = snap(CANVAS_W / 2 + offset);
    const cy = snap(CANVAS_H / 2 + offset);

    if (preset.wallType === 'corner') {
      const len = preset.length || 160;
      const w1 = {
        id: createId('wall'),
        kind: 'wall',
        x1: cx - len / 2,
        y1: cy - len / 2,
        x2: cx + len / 2,
        y2: cy - len / 2,
        thickness: preset.thickness,
        color: preset.color,
      };
      const w2 = {
        id: createId('wall'),
        kind: 'wall',
        x1: cx - len / 2,
        y1: cy - len / 2,
        x2: cx - len / 2,
        y2: cy + len / 2,
        thickness: preset.thickness,
        color: preset.color,
      };
      commitElements([...elements, w1, w2]);
      setSelectedId(w1.id);
      setActiveTool('select');
      if (viewMode === '3d') setViewMode('2d');
      return;
    }

    const half = (preset.length || 200) / 2;
    const next = {
      id: createId('wall'),
      kind: 'wall',
      x1: snap(cx - half),
      y1: cy,
      x2: snap(cx + half),
      y2: cy,
      thickness: preset.thickness,
      color: preset.color,
    };
    commitElements([...elements, next]);
    setSelectedId(next.id);
    setActiveTool('select');
    if (viewMode === '3d') setViewMode('2d');
  };

  const quickAddRoom = (preset) => {
    const offset = (elements.length % 5) * 20;
    const next = {
      id: createId('room'),
      kind: 'room',
      x: snap(CANVAS_W / 2 - preset.width / 2 + offset),
      y: snap(CANVAS_H / 2 - preset.height / 2 + offset),
      width: preset.width,
      height: preset.height,
      label: preset.label,
      material: preset.material,
      color: activeColor,
    };
    commitElements([...elements, next]);
    setSelectedId(next.id);
    setActiveTool('select');
    if (viewMode === '3d') setViewMode('2d');
  };

  const quickAddDoor = (preset) => {
    const offset = (elements.length % 5) * 20;
    const next = {
      id: createId('door'),
      kind: 'door',
      doorType: preset.doorType,
      x: snap(CANVAS_W / 2 - preset.size / 2 + offset),
      y: snap(CANVAS_H / 2 + offset),
      size: preset.size,
      rotation: 0,
      color: preset.color,
    };
    commitElements([...elements, next]);
    setSelectedId(next.id);
    setActiveTool('select');
    if (viewMode === '3d') setViewMode('2d');
  };

  const quickAddWindow = (preset) => {
    const offset = (elements.length % 5) * 20;
    const next = {
      id: createId('win'),
      kind: 'window',
      x: snap(CANVAS_W / 2 - preset.size / 2 + offset),
      y: snap(CANVAS_H / 2 + offset),
      size: preset.size,
      rotation: 0,
      color: preset.color,
    };
    commitElements([...elements, next]);
    setSelectedId(next.id);
    setActiveTool('select');
    if (viewMode === '3d') setViewMode('2d');
  };

  const quickAddFurniture = (preset) => {
    const offset = (elements.length % 5) * 20;
    const next = {
      id: createId('furn'),
      kind: 'furniture',
      furnitureType: preset.type,
      x: snap(CANVAS_W / 2 - preset.width / 2 + offset),
      y: snap(CANVAS_H / 2 - preset.height / 2 + offset),
      width: preset.width,
      height: preset.height,
      rotation: 0,
      color: activeColor,
    };
    commitElements([...elements, next]);
    setSelectedId(next.id);
    setActiveTool('select');
    if (viewMode === '3d') setViewMode('2d');
  };

  // Exports
  const handleExportSVG = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${projectTitle.toLowerCase().replace(/\s+/g, '-')}-blueprint.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPNG = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = CANVAS_W * 2;
      canvas.height = CANVAS_H * 2;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0B0B0A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `${projectTitle.toLowerCase().replace(/\s+/g, '-')}-blueprint.png`;
      link.click();
    };
    img.src = url;
  };

  const handleManualSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ projectTitle, elements }));
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2000);
    } catch {
      // Ignore
    }
  };

  const metrics = useMemo(() => {
    let totalArea = 0;
    let totalWallLength = 0;
    let roomCount = 0;

    for (const el of elements) {
      if (el.kind === 'room') {
        roomCount += 1;
        totalArea += (el.width / PIXELS_PER_METER) * (el.height / PIXELS_PER_METER);
      } else if (el.kind === 'wall') {
        totalWallLength += Math.hypot(el.x2 - el.x1, el.y2 - el.y1) / PIXELS_PER_METER;
      }
    }

    return {
      roomCount,
      totalArea: totalArea.toFixed(1),
      totalWallLength: totalWallLength.toFixed(1),
      elementCount: elements.length,
    };
  }, [elements]);

  const renderElement = (el, isDraft = false) => {
    const isSelected = !isDraft && el.id === selectedId;

    if (el.kind === 'room') {
      const mat = getMaterialConfig(el.material);
      const areaM2 = ((el.width / PIXELS_PER_METER) * (el.height / PIXELS_PER_METER)).toFixed(1);
      const wM = (el.width / PIXELS_PER_METER).toFixed(1);
      const hM = (el.height / PIXELS_PER_METER).toFixed(1);
      const patternUrl = `url(#floor-tex-${el.material || 'travertine'})`;

      return (
        <g
          key={el.id}
          onPointerDown={(e) => !isDraft && handleElementPointerDown(e, el)}
          className={activeTool === 'select' ? 'cursor-move' : activeTool === 'erase' ? 'cursor-pointer' : ''}
        >
          {/* Outer shadow */}
          <rect
            x={el.x + 4}
            y={el.y + 5}
            width={el.width}
            height={el.height}
            fill="rgba(0,0,0,0.4)"
            pointerEvents="none"
          />
          {/* Textured Floor Surface */}
          <rect
            x={el.x}
            y={el.y}
            width={el.width}
            height={el.height}
            fill={patternUrl}
            stroke={isSelected ? '#FFFFFF' : mat.stroke}
            strokeWidth={isSelected ? 3.5 : 2.5}
            strokeDasharray={isDraft ? '8 5' : undefined}
          />
          {/* Architectural Inner Wall Bevel */}
          <rect
            x={el.x + 4}
            y={el.y + 4}
            width={Math.max(0, el.width - 8)}
            height={Math.max(0, el.height - 8)}
            fill="none"
            stroke="rgba(0,0,0,0.35)"
            strokeWidth={3}
            pointerEvents="none"
          />
          {el.width >= 60 && el.height >= 40 && (
            <g pointerEvents="none">
              <rect
                x={el.x + el.width / 2 - 68}
                y={el.y + el.height / 2 - 20}
                width={136}
                height={42}
                rx={3}
                fill="rgba(11, 11, 10, 0.72)"
                stroke="rgba(198, 166, 107, 0.45)"
                strokeWidth={0.9}
              />
              <text
                x={el.x + el.width / 2}
                y={el.y + el.height / 2 - 3}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="13.5"
                fontFamily="Playfair Display, Georgia, serif"
                letterSpacing="0.05em"
              >
                {el.label}
              </text>
              <text
                x={el.x + el.width / 2}
                y={el.y + el.height / 2 + 14}
                textAnchor="middle"
                fill="#C6A66B"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {areaM2} m² · {wM}×{hM}m
              </text>
            </g>
          )}
          {/* Easy Corner Resize Handle when selected */}
          {isSelected && viewMode === '2d' && (
            <rect
              x={el.x + el.width - 8}
              y={el.y + el.height - 8}
              width={16}
              height={16}
              fill="#C6A66B"
              stroke="#0B0B0A"
              strokeWidth={2}
              onPointerDown={(e) => handleRoomResizeDown(e, el)}
              className="cursor-nwse-resize"
            />
          )}
        </g>
      );
    }

    if (el.kind === 'wall') {
      const lenPx = Math.hypot(el.x2 - el.x1, el.y2 - el.y1);
      const len = (lenPx / PIXELS_PER_METER).toFixed(2);
      const angleDeg = (Math.atan2(el.y2 - el.y1, el.x2 - el.x1) * 180) / Math.PI;
      const mx = (el.x1 + el.x2) / 2;
      const my = (el.y1 + el.y2) / 2;
      const thick = Math.max(8, el.thickness || 10);
      const isGlass = el.color === '#7CC6DF';
      const isGold = el.color === '#C6A66B' || el.color === '#9E814D';

      return (
        <g
          key={el.id}
          onPointerDown={(e) => !isDraft && handleElementPointerDown(e, el)}
          className={activeTool === 'select' ? 'cursor-move' : activeTool === 'erase' ? 'cursor-pointer' : ''}
        >
          {/* Invisible wide hit area */}
          <line
            x1={el.x1}
            y1={el.y1}
            x2={el.x2}
            y2={el.y2}
            stroke="transparent"
            strokeWidth={Math.max(24, thick + 14)}
          />
          {/* Rich Illustrated Wall Body */}
          <g transform={`translate(${el.x1}, ${el.y1}) rotate(${angleDeg})`}>
            {/* Wall drop shadow */}
            <rect x={0} y={-thick / 2 + 3} width={lenPx} height={thick} fill="rgba(0,0,0,0.5)" />
            {/* Wall core fill with texture/gradient */}
            <rect
              x={0}
              y={-thick / 2}
              width={lenPx}
              height={thick}
              fill={
                isGlass
                  ? 'url(#wall-tex-glass)'
                  : isGold
                  ? 'url(#wall-tex-gold)'
                  : 'url(#wall-tex-concrete)'
              }
              stroke={isSelected ? '#C6A66B' : isGlass ? '#9ce0f7' : '#262420'}
              strokeWidth={isSelected ? 2 : 1.2}
            />
            {/* Top specular architectural highlight line */}
            <line
              x1={0}
              y1={-thick / 2 + 1.5}
              x2={lenPx}
              y2={-thick / 2 + 1.5}
              stroke={isGlass ? '#ffffff' : 'rgba(255,255,255,0.45)'}
              strokeWidth={1.2}
            />
            {/* Wall end caps */}
            <rect x={-1} y={-thick / 2} width={3} height={thick} fill="#C6A66B" opacity={0.75} />
            <rect x={Math.max(0, lenPx - 2)} y={-thick / 2} width={3} height={thick} fill="#C6A66B" opacity={0.75} />
          </g>

          {(isDraft || isSelected) && (
            <g pointerEvents="none">
              <rect
                x={mx - 34}
                y={my - thick / 2 - 28}
                width={68}
                height={22}
                rx={3}
                fill="#0B0B0A"
                stroke="#C6A66B"
                strokeWidth={1.2}
              />
              <text
                x={mx}
                y={my - thick / 2 - 13}
                textAnchor="middle"
                fill="#C6A66B"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {len} m
              </text>
            </g>
          )}
        </g>
      );
    }

    if (el.kind === 'door') {
      const s = el.size || 48;
      const dType = el.doorType || 'single';
      const strokeCol = isSelected ? '#FFFFFF' : el.color;

      return (
        <g
          key={el.id}
          transform={`translate(${el.x}, ${el.y}) rotate(${el.rotation || 0})`}
          onPointerDown={(e) => !isDraft && handleElementPointerDown(e, el)}
          className={activeTool === 'select' ? 'cursor-move' : activeTool === 'erase' ? 'cursor-pointer' : ''}
        >
          <rect x={-6} y={-8} width={s + 12} height={s + 16} fill="transparent" />

          {dType === 'double' ? (
            <>
              {/* Door frame jambs */}
              <rect x={-4} y={-5} width={6} height={10} fill="#8c6d3b" stroke="#C6A66B" strokeWidth={0.8} />
              <rect x={s - 2} y={-5} width={6} height={10} fill="#8c6d3b" stroke="#C6A66B" strokeWidth={0.8} />
              {/* Twin shaded wood/gold leaves */}
              <rect x={0} y={0} width={5} height={s / 2} rx={1} fill="url(#wall-tex-gold)" stroke={strokeCol} strokeWidth={0.8} />
              <rect x={s - 5} y={0} width={5} height={s / 2} rx={1} fill="url(#wall-tex-gold)" stroke={strokeCol} strokeWidth={0.8} />
              <path
                d={`M 2 ${s / 2} A ${s / 2} ${s / 2} 0 0 0 ${s / 2} 0`}
                fill="rgba(198,166,107,0.16)"
                stroke={strokeCol}
                strokeWidth={1.2}
                strokeDasharray="4 3"
              />
              <path
                d={`M ${s - 2} ${s / 2} A ${s / 2} ${s / 2} 0 0 1 ${s / 2} 0`}
                fill="rgba(198,166,107,0.16)"
                stroke={strokeCol}
                strokeWidth={1.2}
                strokeDasharray="4 3"
              />
            </>
          ) : dType === 'sliding' ? (
            <>
              <rect x={0} y={-7} width={s} height={14} fill="#16181c" stroke="#C6A66B" strokeWidth={1.2} />
              <rect x={3} y={-5} width={s * 0.54} height={5} fill="url(#wall-tex-glass)" stroke="#9ce0f7" strokeWidth={0.9} />
              <rect x={s * 0.43} y={0} width={s * 0.54} height={5} fill="url(#wall-tex-glass)" stroke="#7CC6DF" strokeWidth={0.9} />
            </>
          ) : dType === 'arch' ? (
            <>
              <rect x={-4} y={-5} width={6} height={10} fill="#EAE6DF" stroke="#C6A66B" strokeWidth={0.8} />
              <rect x={s - 2} y={-5} width={6} height={10} fill="#EAE6DF" stroke="#C6A66B" strokeWidth={0.8} />
              <line x1={2} y1={0} x2={s - 2} y2={0} stroke={strokeCol} strokeWidth={2} strokeDasharray="6 4" />
            </>
          ) : (
            <>
              {/* Door frame jambs */}
              <rect x={-4} y={-5} width={6} height={10} fill="#7d6135" stroke="#C6A66B" strokeWidth={0.8} />
              <rect x={s - 2} y={-5} width={6} height={10} fill="#7d6135" stroke="#C6A66B" strokeWidth={0.8} />
              {/* Realistic door swing arc */}
              <path
                d={`M 3 ${s} A ${s} ${s} 0 0 0 ${s} 0 L 3 0 Z`}
                fill="rgba(198,166,107,0.13)"
                stroke={strokeCol}
                strokeWidth={1.2}
                strokeDasharray="4 3"
              />
              {/* 3D Shaded Wood / Gold Door Leaf + Brass Handle */}
              <rect
                x={0}
                y={0}
                width={dType === 'entrance' ? 7 : 5}
                height={s}
                rx={1}
                fill="url(#wall-tex-gold)"
                stroke="#f5e1b0"
                strokeWidth={0.8}
              />
              <circle cx={dType === 'entrance' ? 8 : 6} cy={s - 8} r={2} fill="#FFFFFF" />
            </>
          )}
        </g>
      );
    }

    if (el.kind === 'window') {
      const s = el.size || 88;
      return (
        <g
          key={el.id}
          transform={`translate(${el.x}, ${el.y}) rotate(${el.rotation || 0})`}
          onPointerDown={(e) => !isDraft && handleElementPointerDown(e, el)}
          className={activeTool === 'select' ? 'cursor-move' : activeTool === 'erase' ? 'cursor-pointer' : ''}
        >
          {/* Soft sunlight glow cast by window */}
          <rect x={2} y={7} width={s - 4} height={16} fill="url(#window-light-glow)" pointerEvents="none" />
          {/* Dark bronze architectural window frame */}
          <rect
            x={0}
            y={-8}
            width={s}
            height={16}
            rx={1}
            fill="#1c1b18"
            stroke={isSelected ? '#FFFFFF' : '#C6A66B'}
            strokeWidth={1.4}
          />
          {/* Glossy blue-teal glass glazing */}
          <rect x={4} y={-5} width={s - 8} height={10} fill="url(#wall-tex-glass)" stroke="#9ce0f7" strokeWidth={0.9} />
          {/* Center mullion & glass reflection */}
          <line x1={s / 2} y1={-7} x2={s / 2} y2={7} stroke="#C6A66B" strokeWidth={2} />
          <line x1={8} y1={-1} x2={s - 8} y2={-1} stroke="rgba(255,255,255,0.65)" strokeWidth={1.1} />
        </g>
      );
    }

    if (el.kind === 'furniture') {
      return (
        <g
          key={el.id}
          transform={`translate(${el.x + el.width / 2}, ${el.y + el.height / 2}) rotate(${el.rotation || 0}) translate(${-el.width / 2}, ${-el.height / 2})`}
          onPointerDown={(e) => !isDraft && handleElementPointerDown(e, el)}
          className={activeTool === 'select' ? 'cursor-move' : activeTool === 'erase' ? 'cursor-pointer' : ''}
        >
          <FurnitureSymbol
            type={el.furnitureType}
            width={el.width}
            height={el.height}
            color={el.color}
            selected={isSelected}
          />
        </g>
      );
    }

    if (el.kind === 'sketch') {
      const d = el.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      return (
        <path
          key={el.id}
          d={d}
          fill="none"
          stroke={isSelected ? '#FFFFFF' : el.color}
          strokeWidth={el.strokeWidth || 3}
          strokeLinecap="round"
          strokeLinejoin="round"
          onPointerDown={(e) => !isDraft && handleElementPointerDown(e, el)}
          className={activeTool === 'select' ? 'cursor-move' : activeTool === 'erase' ? 'cursor-pointer' : ''}
        />
      );
    }

    if (el.kind === 'dimension') {
      const len = distMeters(el.x1, el.y1, el.x2, el.y2);
      const mx = (el.x1 + el.x2) / 2;
      const my = (el.y1 + el.y2) / 2;

      return (
        <g
          key={el.id}
          onPointerDown={(e) => !isDraft && handleElementPointerDown(e, el)}
          className={activeTool === 'select' ? 'cursor-move' : activeTool === 'erase' ? 'cursor-pointer' : ''}
        >
          <line
            x1={el.x1}
            y1={el.y1}
            x2={el.x2}
            y2={el.y2}
            stroke={isSelected ? '#FFFFFF' : el.color}
            strokeWidth={1.5}
            strokeDasharray="5 3"
          />
          <circle cx={el.x1} cy={el.y1} r={4} fill={el.color} />
          <circle cx={el.x2} cy={el.y2} r={4} fill={el.color} />
          <rect x={mx - 32} y={my - 12} width={64} height={24} rx={3} fill="#0B0B0A" stroke={el.color} strokeWidth={1.2} />
          <text
            x={mx}
            y={my + 4}
            textAnchor="middle"
            fill={el.color}
            fontSize="12"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
          >
            {len} m
          </text>
        </g>
      );
    }

    if (el.kind === 'text') {
      return (
        <g
          key={el.id}
          transform={`translate(${el.x}, ${el.y})`}
          onPointerDown={(e) => !isDraft && handleElementPointerDown(e, el)}
          className={activeTool === 'select' ? 'cursor-move' : activeTool === 'erase' ? 'cursor-pointer' : ''}
        >
          <text
            fill={isSelected ? '#FFFFFF' : el.color}
            fontSize="16"
            fontFamily="Playfair Display, Georgia, serif"
            letterSpacing="0.06em"
          >
            {el.text}
          </text>
        </g>
      );
    }

    return null;
  };

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-[70] flex flex-col bg-obsidian p-3 sm:p-4'
          : 'min-h-screen bg-obsidian pt-24 pb-10'
      }
    >
      <div className={isFullscreen ? 'flex h-full flex-col' : 'mx-auto w-full px-3 sm:px-5 lg:px-6'}>
        {/* TOP COMPACT STUDIO BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-obsidian-border pb-3">
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              aria-label="Architectural project title"
              className="w-56 border-b border-transparent bg-transparent font-serif text-xl text-ivory transition-colors hover:border-obsidian-border focus:border-gold focus:outline-none sm:w-72 sm:text-2xl"
            />
            <span className="border border-gold/40 bg-gold/10 px-2.5 py-1 font-mono text-[11px] text-gold">
              {metrics.totalArea} m² · {metrics.totalWallLength}m walls
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <select
              aria-label="Load starter blueprint template"
              onChange={(e) => {
                if (e.target.value) loadTemplate(e.target.value);
                e.target.value = '';
              }}
              defaultValue=""
              className="border border-obsidian-border bg-obsidian-light px-3 py-2 text-xs text-ivory-soft focus:border-gold focus:outline-none"
            >
              <option value="" disabled>
                Templates...
              </option>
              <option value="villaNoir">Villa Noir Residence</option>
              <option value="penthouse">Penthouse Lumière</option>
              <option value="empty">Empty Blueprint</option>
            </select>

            {/* 2D / 3D Switch */}
            <div className="flex border border-obsidian-border bg-obsidian-light">
              <button
                type="button"
                onClick={() => setViewMode('2d')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs uppercase tracking-wider transition-colors ${
                  viewMode === '2d' ? 'bg-gold font-medium text-obsidian' : 'text-ivory-muted hover:text-ivory'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                2D
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('3d');
                  setSelectedId(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs uppercase tracking-wider transition-colors ${
                  viewMode === '3d' ? 'bg-gold font-medium text-obsidian' : 'text-ivory-muted hover:text-ivory'
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                3D
              </button>
            </div>

            <button
              type="button"
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              title="Undo (Ctrl+Z)"
              className="border border-obsidian-border bg-obsidian-light p-2 text-ivory-soft hover:border-gold hover:text-gold disabled:opacity-35"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              title="Redo (Ctrl+Y)"
              className="border border-obsidian-border bg-obsidian-light p-2 text-ivory-soft hover:border-gold hover:text-gold disabled:opacity-35"
            >
              <Redo2 className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleManualSave}
              className="inline-flex items-center gap-1.5 border border-obsidian-border bg-obsidian-light px-3 py-2 text-xs text-ivory-soft hover:border-gold hover:text-gold"
            >
              {savedToast ? <Check className="h-3.5 w-3.5 text-gold" /> : <Save className="h-3.5 w-3.5 text-gold" />}
              <span className="hidden sm:inline">{savedToast ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportPNG}
              className="btn-gold px-3.5 py-2 text-[11px]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PNG</span>
            </button>
            <button
              type="button"
              onClick={handleExportSVG}
              className="border border-gold/50 px-2.5 py-2 text-[11px] uppercase text-gold hover:bg-gold hover:text-obsidian"
            >
              SVG
            </button>

            <button
              type="button"
              onClick={() => setShowInspector((s) => !s)}
              title="Toggle Properties Panel"
              className={`border px-2.5 py-2 text-xs transition-colors ${
                showInspector
                  ? 'border-gold/60 bg-gold/10 text-gold'
                  : 'border-obsidian-border bg-obsidian-light text-ivory-muted hover:text-ivory'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              title={isFullscreen ? 'Exit Fullscreen (Esc)' : 'Fullscreen Drawing Mode'}
              className="border border-gold/60 bg-obsidian-light p-2 text-gold hover:bg-gold hover:text-obsidian"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* HORIZONTAL QUICK-DRAW TOOLBAR (Easy one-click access!) */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border border-obsidian-border bg-obsidian-light px-3 py-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {TOOLS.map((tool) => {
              const Icon = tool.icon;
              const isActive = activeTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    setActiveTool(tool.id);
                    if (viewMode === '3d') setViewMode('2d');
                    if (['room', 'door', 'window', 'furniture', 'wall'].includes(tool.id)) {
                      setShowInspector(true);
                    }
                  }}
                  title={`${tool.label} (${tool.shortcut})`}
                  className={`inline-flex items-center gap-1.5 border px-3 py-2 text-xs transition-all ${
                    isActive
                      ? 'border-gold bg-gold font-semibold text-obsidian shadow-sm'
                      : 'border-obsidian-border bg-obsidian text-ivory-soft hover:border-gold/60 hover:text-gold'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => setSnapEnabled((p) => !p)}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 uppercase tracking-wider ${
                snapEnabled
                  ? 'border-gold/50 bg-gold/15 text-gold'
                  : 'border-obsidian-border text-ivory-muted'
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5" />
              Snap: {snapEnabled ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => setOrthoLock((p) => !p)}
              title="Automatically keeps walls straight horizontally or vertically"
              className={`border px-2.5 py-1.5 uppercase tracking-wider ${
                orthoLock
                  ? 'border-gold/50 bg-gold/15 text-gold'
                  : 'border-obsidian-border text-ivory-muted'
              }`}
            >
              Straight: {orthoLock ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => setShowGrid((p) => !p)}
              className="border border-obsidian-border px-2.5 py-1.5 uppercase tracking-wider text-ivory-muted hover:text-ivory"
            >
              Grid: {showGrid ? 'ON' : 'OFF'}
            </button>

            <div className="flex items-center gap-1 border border-obsidian-border bg-obsidian px-2 py-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
                aria-label="Zoom out"
                className="p-0.5 text-ivory-soft hover:text-gold"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Reset Zoom"
                className="w-11 text-center font-mono text-ivory hover:text-gold"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.15).toFixed(2)))}
                aria-label="Zoom in"
                className="p-0.5 text-ivory-soft hover:text-gold"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* MAIN MASSIVE DRAWING CANVAS + OPTIONAL SLIM INSPECTOR */}
        <div
          className={`mt-3 grid gap-3 ${
            showInspector ? 'xl:grid-cols-12' : 'grid-cols-1'
          } ${isFullscreen ? 'min-h-0 flex-1' : ''}`}
        >
          {/* HUGE BLUEPRINT CANVAS */}
          <div className={showInspector ? 'xl:col-span-9 2xl:col-span-10' : 'col-span-1'}>
            <div className="flex h-full flex-col overflow-hidden border border-gold/30 bg-[#080807]">
              {/* Live Coordinate & Hint Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-obsidian-border bg-obsidian-light/90 px-4 py-1.5 text-xs text-ivory-muted">
                <span className="font-mono">
                  X: <strong className="text-gold">{(cursorPos.x / PIXELS_PER_METER).toFixed(2)}m</strong>{' '}
                  · Y: <strong className="text-gold">{(cursorPos.y / PIXELS_PER_METER).toFixed(2)}m</strong>
                </span>
                <span className="text-ivory-soft">
                  {viewMode === '3d'
                    ? '3D Isometric Preview — click 2D above to continue drawing'
                    : activeTool === 'wall'
                    ? 'Click & drag anywhere to draw straight walls (hold Alt for free angle)'
                    : activeTool === 'room'
                    ? 'Click & drag to draw a room — select it to rename or resize corner'
                    : activeTool === 'furniture'
                    ? `Click on the plan to place: ${FURNITURE_CATALOG.find((f) => f.type === activeFurniture)?.label}`
                    : activeTool === 'select'
                    ? 'Click to select, drag to move, or drag the gold corner square to resize rooms'
                    : activeTool === 'erase'
                    ? 'Click any wall, room, or item to delete it'
                    : 'Click or drag on the drafting board'}
                </span>
                <span className="hidden font-mono text-[11px] text-ivory-muted sm:inline">
                  1 square = 0.5m
                </span>
              </div>

              {/* Large Full-Area Stage: Real 3D View OR 2D Blueprint */}
              {viewMode === '3d' ? (
                <Architectural3DView
                  elements={elements}
                  canvasW={CANVAS_W}
                  canvasH={CANVAS_H}
                  projectTitle={projectTitle}
                  isFullscreen={isFullscreen}
                />
              ) : (
              <div
                className={`relative flex flex-1 items-center justify-center overflow-auto bg-[#070706] p-2 sm:p-3 ${
                  isFullscreen ? 'min-h-0' : 'min-h-[68vh]'
                }`}
              >
                <div
                  style={{
                    width: `${zoom * 100}%`,
                    maxWidth: zoom <= 1 ? '100%' : 'none',
                  }}
                >
                  <svg
                    ref={svgRef}
                    viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
                    onPointerDown={handleCanvasPointerDown}
                    onPointerMove={handleCanvasPointerMove}
                    onPointerUp={handleCanvasPointerUp}
                    onPointerLeave={() => {
                      handleCanvasPointerUp();
                      setCursorPos((p) => ({ ...p, inside: false }));
                    }}
                    className={`block h-auto w-full select-none touch-none border border-gold/30 bg-[#0B0B0A] ${
                      viewMode === '3d'
                        ? 'cursor-default'
                        : activeTool === 'select'
                        ? 'cursor-default'
                        : activeTool === 'erase'
                        ? 'cursor-not-allowed'
                        : 'cursor-crosshair'
                    }`}
                  >
                    <defs>
                      <pattern
                        id="obsidian-grid-minor"
                        width={GRID_SIZE}
                        height={GRID_SIZE}
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`}
                          fill="none"
                          stroke="#1F1E1A"
                          strokeWidth="0.9"
                        />
                      </pattern>
                      <pattern
                        id="obsidian-grid-major"
                        width={GRID_SIZE * 4}
                        height={GRID_SIZE * 4}
                        patternUnits="userSpaceOnUse"
                      >
                        <rect width={GRID_SIZE * 4} height={GRID_SIZE * 4} fill="url(#obsidian-grid-minor)" />
                        <path
                          d={`M ${GRID_SIZE * 4} 0 L 0 0 0 ${GRID_SIZE * 4}`}
                          fill="none"
                          stroke="#343127"
                          strokeWidth="1.2"
                        />
                      </pattern>

                      {/* Rich Architectural Wall & Glass Gradients */}
                      <linearGradient id="wall-tex-concrete" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f0ece3" />
                        <stop offset="50%" stopColor="#cfc9bc" />
                        <stop offset="100%" stopColor="#999284" />
                      </linearGradient>
                      <linearGradient id="wall-tex-gold" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f5e1b0" />
                        <stop offset="50%" stopColor="#C6A66B" />
                        <stop offset="100%" stopColor="#8c6b32" />
                      </linearGradient>
                      <linearGradient id="wall-tex-glass" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#a8e6fa" stopOpacity="0.85" />
                        <stop offset="50%" stopColor="#4aa7c7" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#266d87" stopOpacity="0.85" />
                      </linearGradient>
                      <linearGradient id="window-light-glow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#9ce0f7" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#9ce0f7" stopOpacity="0" />
                      </linearGradient>

                      {/* Procedural Architectural Floor Material Textures */}
                      <pattern id="floor-tex-travertine" width="40" height="40" patternUnits="userSpaceOnUse">
                        <rect width="40" height="40" fill="#5e513e" />
                        <path d="M40 0H0V40" fill="none" stroke="rgba(255,245,225,0.14)" strokeWidth="1" />
                        <path d="M0 20 Q20 17 40 20" fill="none" stroke="rgba(255,240,210,0.08)" strokeWidth="1" />
                      </pattern>
                      <pattern id="floor-tex-oak" width="24" height="48" patternUnits="userSpaceOnUse">
                        <rect width="24" height="48" fill="#5c4028" />
                        <rect x="0" y="0" width="12" height="48" fill="#66472d" />
                        <path d="M12 0V48M24 0V48M0 24H12M12 12H24" fill="none" stroke="rgba(20,10,4,0.35)" strokeWidth="1" />
                      </pattern>
                      <pattern id="floor-tex-basalt" width="36" height="36" patternUnits="userSpaceOnUse">
                        <rect width="36" height="36" fill="#262624" />
                        <path d="M36 0H0V36" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                      </pattern>
                      <pattern id="floor-tex-marble" width="48" height="48" patternUnits="userSpaceOnUse">
                        <rect width="48" height="48" fill="#18191c" />
                        <path d="M48 0H0V48" fill="none" stroke="rgba(198,166,107,0.12)" strokeWidth="0.9" />
                        <path d="M0 12 Q24 22 48 6 M6 48 Q24 30 48 40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.9" />
                      </pattern>
                      <pattern id="floor-tex-water" width="44" height="28" patternUnits="userSpaceOnUse">
                        <rect width="44" height="28" fill="#1b6b87" />
                        <path d="M0 10 Q11 5 22 10 T44 10 M0 22 Q11 17 22 22 T44 22" fill="none" stroke="rgba(180,240,255,0.3)" strokeWidth="1.2" />
                      </pattern>
                      <pattern id="floor-tex-garden" width="32" height="32" patternUnits="userSpaceOnUse">
                        <rect width="32" height="32" fill="#2d4f32" />
                        <circle cx="8" cy="8" r="2.2" fill="rgba(155,215,160,0.18)" />
                        <circle cx="24" cy="20" r="2.6" fill="rgba(155,215,160,0.15)" />
                        <circle cx="14" cy="26" r="1.8" fill="rgba(120,185,125,0.2)" />
                      </pattern>
                    </defs>

                    {/* Background Grid */}
                    <rect
                      data-canvas-bg="true"
                      x={0}
                      y={0}
                      width={CANVAS_W}
                      height={CANVAS_H}
                      fill={showGrid ? 'url(#obsidian-grid-major)' : '#0B0B0A'}
                    />

                    {/* Outer Architectural Frame */}
                    <rect
                      x={12}
                      y={12}
                      width={CANVAS_W - 24}
                      height={CANVAS_H - 24}
                      fill="none"
                      stroke="#2E2C24"
                      strokeWidth={1.2}
                      pointerEvents="none"
                    />

                    {/* Title Block */}
                    <g pointerEvents="none" opacity={0.9}>
                      <rect
                        x={CANVAS_W - 270}
                        y={CANVAS_H - 68}
                        width={248}
                        height={48}
                        fill="#0B0B0A"
                        stroke="#C6A66B"
                        strokeOpacity={0.55}
                        strokeWidth={1}
                      />
                      <text
                        x={CANVAS_W - 256}
                        y={CANVAS_H - 46}
                        fill="#C6A66B"
                        fontSize="11"
                        letterSpacing="0.22em"
                        fontFamily="Playfair Display, Georgia, serif"
                      >
                        OBSIDIAN STUDIO
                      </text>
                      <text
                        x={CANVAS_W - 256}
                        y={CANVAS_H - 28}
                        fill="#EAE6DF"
                        fontSize="10"
                        fontFamily="DM Sans, sans-serif"
                      >
                        {projectTitle.slice(0, 28)} · {metrics.totalArea} m²
                      </text>
                    </g>

                    {/* Elements: Rooms first, then structural & furniture */}
                    {elements.filter((e) => e.kind === 'room').map((el) => renderElement(el))}
                    {elements.filter((e) => e.kind !== 'room').map((el) => renderElement(el))}

                    {/* Draft element being drawn */}
                    {draft && renderElement(draft, true)}

                    {/* Live Magnetic Snap Crosshair Guide (makes drawing effortless!) */}
                    {cursorPos.inside && viewMode === '2d' && activeTool !== 'select' && activeTool !== 'erase' && (
                      <g pointerEvents="none">
                        <line
                          x1={cursorPos.x - 14}
                          y1={cursorPos.y}
                          x2={cursorPos.x + 14}
                          y2={cursorPos.y}
                          stroke="#C6A66B"
                          strokeWidth={1}
                          opacity={0.75}
                        />
                        <line
                          x1={cursorPos.x}
                          y1={cursorPos.y - 14}
                          x2={cursorPos.x}
                          y2={cursorPos.y + 14}
                          stroke="#C6A66B"
                          strokeWidth={1}
                          opacity={0.75}
                        />
                        <circle cx={cursorPos.x} cy={cursorPos.y} r={3.5} fill="#C6A66B" />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDE VISUAL CATALOG & INSPECTOR PANEL */}
          {showInspector && (
            <aside className="max-h-[76vh] space-y-3 overflow-y-auto pr-0.5 xl:col-span-3 2xl:col-span-2">
              {/* Contextual Visual Catalog Panel */}
              <div className="border border-gold/35 bg-obsidian-light p-4">
                <p className="text-[10px] font-medium uppercase tracking-editorial text-gold">
                  {activeTool === 'wall'
                    ? 'Wall Library · Click or + Add'
                    : activeTool === 'room'
                    ? 'Ready Rooms · Click or + Add'
                    : activeTool === 'door'
                    ? 'Door Library · Click or + Add'
                    : activeTool === 'window'
                    ? 'Window Library · Click or + Add'
                    : activeTool === 'furniture'
                    ? 'Furniture Library · Click or + Add'
                    : 'Tool Options'}
                </p>

                {/* WALLS VISUAL CATALOG WITH ILLUSTRATIONS */}
                {activeTool === 'wall' && (
                  <div className="mt-3 space-y-3">
                    <div className="space-y-2">
                      {WALL_PRESETS.map((preset) => {
                        const isSelected = activeWallPreset?.id === preset.id;
                        return (
                          <div
                            key={preset.id}
                            className={`flex items-center justify-between gap-2 border p-2 transition-colors ${
                              isSelected
                                ? 'border-gold bg-gold/15'
                                : 'border-obsidian-border bg-obsidian hover:border-gold/50'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setActiveWallPreset(preset);
                                setWallThickness(preset.thickness);
                                setActiveColor(preset.color);
                              }}
                              className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                            >
                              <CatalogThumbnail kind="wall" preset={preset} />
                              <div className="min-w-0">
                                <p className="truncate text-xs font-medium text-ivory">
                                  {preset.label}
                                </p>
                                <p className="text-[10px] text-ivory-muted">{preset.sizeText}</p>
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => quickAddWall(preset)}
                              className="shrink-0 border border-gold/60 bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-gold-light"
                            >
                              + Add
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="border-t border-obsidian-border pt-3">
                      <div className="mb-1.5 flex justify-between text-xs text-ivory-soft">
                        <span>Custom Width</span>
                        <span className="font-mono text-gold">{wallThickness}px</span>
                      </div>
                      <input
                        type="range"
                        min={4}
                        max={16}
                        step={2}
                        value={wallThickness}
                        onChange={(e) => setWallThickness(Number(e.target.value))}
                        className="w-full accent-gold"
                      />
                    </div>
                  </div>
                )}

                {/* ROOMS CATALOG WITH VISUAL THUMBNAILS & NAMES */}
                {activeTool === 'room' && (
                  <div className="mt-3 space-y-3">
                    <div className="space-y-2">
                      {ROOM_PRESETS.map((preset) => {
                        const isSelected = activeRoomPreset?.id === preset.id;
                        return (
                          <div
                            key={preset.id}
                            className={`flex items-center justify-between gap-2 border p-2 transition-colors ${
                              isSelected
                                ? 'border-gold bg-gold/15'
                                : 'border-obsidian-border bg-obsidian hover:border-gold/50'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setActiveRoomPreset(preset);
                                setActiveMaterial(preset.material);
                              }}
                              className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                            >
                              <CatalogThumbnail kind="room" preset={preset} />
                              <div className="min-w-0">
                                <p className="truncate text-xs font-medium text-ivory">
                                  {preset.label}
                                </p>
                                <p className="text-[10px] text-ivory-muted">{preset.sizeText}</p>
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => quickAddRoom(preset)}
                              className="shrink-0 border border-gold/60 bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-gold-light"
                            >
                              + Add
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="border-t border-obsidian-border pt-3">
                      <p className="mb-2 text-[10px] uppercase tracking-wider text-ivory-muted">
                        Floor Material
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {ROOM_MATERIALS.map((mat) => (
                          <button
                            key={mat.id}
                            type="button"
                            onClick={() => setActiveMaterial(mat.id)}
                            className={`flex items-center gap-1.5 border px-2 py-1.5 text-left text-[11px] transition-colors ${
                              activeMaterial === mat.id
                                ? 'border-gold bg-gold/15 text-gold'
                                : 'border-obsidian-border bg-obsidian text-ivory-soft hover:border-gold/50'
                            }`}
                          >
                            <span
                              className="h-3 w-3 shrink-0 border border-ivory/30"
                              style={{ backgroundColor: mat.fill }}
                            />
                            <span className="truncate">{mat.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* DOORS VISUAL CATALOG WITH ARCHITECTURAL PREVIEWS */}
                {activeTool === 'door' && (
                  <div className="mt-3 space-y-2">
                    {DOOR_PRESETS.map((preset) => {
                      const isSelected = activeDoorPreset?.id === preset.id;
                      return (
                        <div
                          key={preset.id}
                          className={`flex items-center justify-between gap-2 border p-2 transition-colors ${
                            isSelected
                              ? 'border-gold bg-gold/15'
                              : 'border-obsidian-border bg-obsidian hover:border-gold/50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveDoorPreset(preset)}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                          >
                            <CatalogThumbnail kind="door" preset={preset} />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-ivory">
                                {preset.label}
                              </p>
                              <p className="text-[10px] text-ivory-muted">{preset.sizeText}</p>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => quickAddDoor(preset)}
                            className="shrink-0 border border-gold/60 bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-gold-light"
                          >
                            + Add
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* WINDOWS VISUAL CATALOG WITH ARCHITECTURAL PREVIEWS */}
                {activeTool === 'window' && (
                  <div className="mt-3 space-y-2">
                    {WINDOW_PRESETS.map((preset) => {
                      const isSelected = activeWindowPreset?.id === preset.id;
                      return (
                        <div
                          key={preset.id}
                          className={`flex items-center justify-between gap-2 border p-2 transition-colors ${
                            isSelected
                              ? 'border-gold bg-gold/15'
                              : 'border-obsidian-border bg-obsidian hover:border-gold/50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveWindowPreset(preset)}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                          >
                            <CatalogThumbnail kind="window" preset={preset} />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-ivory">
                                {preset.label}
                              </p>
                              <p className="text-[10px] text-ivory-muted">{preset.sizeText}</p>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => quickAddWindow(preset)}
                            className="shrink-0 border border-gold/60 bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-gold-light"
                          >
                            + Add
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* FURNITURE VISUAL CATALOG WITH ARCHITECTURAL PREVIEWS */}
                {activeTool === 'furniture' && (
                  <div className="mt-3 space-y-2">
                    {FURNITURE_CATALOG.map((item) => {
                      const isSelected = activeFurniture === item.type;
                      return (
                        <div
                          key={item.type}
                          className={`flex items-center justify-between gap-2 border p-2 transition-colors ${
                            isSelected
                              ? 'border-gold bg-gold/15'
                              : 'border-obsidian-border bg-obsidian hover:border-gold/50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveFurniture(item.type)}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                          >
                            <CatalogThumbnail kind="furniture" preset={item} />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-ivory">
                                {item.label}
                              </p>
                              <p className="text-[10px] text-ivory-muted">
                                {(item.width / PIXELS_PER_METER).toFixed(1)}m ×{' '}
                                {(item.height / PIXELS_PER_METER).toFixed(1)}m
                              </p>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => quickAddFurniture(item)}
                            className="shrink-0 border border-gold/60 bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-gold-light"
                          >
                            + Add
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* COLOR PICKER */}
                <div className="mt-4 border-t border-obsidian-border pt-3">
                  <p className="mb-2 text-[11px] text-ivory-muted">Color</p>
                  <div className="flex flex-wrap gap-2">
                    {STROKE_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        title={c.name}
                        onClick={() => setActiveColor(c.value)}
                        className={`h-6 w-6 border transition-transform ${
                          activeColor === c.value
                            ? 'scale-110 border-gold ring-2 ring-gold/60'
                            : 'border-obsidian-border hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.value }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Selected Element Editor */}
              {selectedElement && (
                <div className="border border-gold/50 bg-obsidian-light p-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-medium uppercase tracking-editorial text-gold">
                      Selected · {selectedElement.kind}
                    </p>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={duplicateSelected}
                        title="Duplicate"
                        className="border border-obsidian-border p-1.5 text-ivory-soft hover:border-gold hover:text-gold"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={deleteSelected}
                        title="Delete"
                        className="border border-obsidian-border p-1.5 text-red-400 hover:border-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {selectedElement.kind === 'room' && (
                    <div className="mt-3 space-y-2.5">
                      <input
                        type="text"
                        value={selectedElement.label}
                        onChange={(e) => updateSelected({ label: e.target.value })}
                        placeholder="Room Name"
                        className="w-full border border-obsidian-border bg-obsidian px-2.5 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                      />
                      <select
                        value={selectedElement.material}
                        onChange={(e) => updateSelected({ material: e.target.value })}
                        className="w-full border border-obsidian-border bg-obsidian px-2.5 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                      >
                        {ROOM_MATERIALS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {selectedElement.kind === 'text' && (
                    <input
                      type="text"
                      value={selectedElement.text}
                      onChange={(e) => updateSelected({ text: e.target.value })}
                      className="mt-3 w-full border border-obsidian-border bg-obsidian px-2.5 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                    />
                  )}

                  {['door', 'window', 'furniture'].includes(selectedElement.kind) && (
                    <button
                      type="button"
                      onClick={() =>
                        updateSelected({ rotation: ((selectedElement.rotation || 0) + 90) % 360 })
                      }
                      className="mt-3 flex w-full items-center justify-center gap-1.5 border border-gold/50 py-2 text-xs uppercase tracking-wider text-gold hover:bg-gold hover:text-obsidian"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                      Rotate 90° ({selectedElement.rotation || 0}°)
                    </button>
                  )}
                </div>
              )}

              {/* Clear Canvas */}
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Clear the entire blueprint canvas?')) {
                    commitElements([]);
                    setSelectedId(null);
                  }
                }}
                className="flex w-full items-center justify-center gap-2 border border-obsidian-border bg-obsidian-light py-2.5 text-xs uppercase tracking-wider text-ivory-muted hover:border-red-400/60 hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear Blueprint
              </button>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
