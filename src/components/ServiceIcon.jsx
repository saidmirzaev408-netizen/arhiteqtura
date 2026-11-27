import { Compass, Layers, Building2, Trees, Box, HardHat } from 'lucide-react';

const ICON_MAP = {
  Compass,
  Layers,
  Building2,
  Trees,
  Box,
  HardHat,
};

export default function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const Icon = ICON_MAP[name] || Compass;
  return <Icon className={className} strokeWidth={1.4} aria-hidden="true" />;
}

