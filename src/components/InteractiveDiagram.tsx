import React, { Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Cpu } from 'lucide-react';
import { cn } from '../utils/cn';
import { useAppMotion } from '../providers/MotionProvider';
import { PRODUCTS_DATA } from '../data/printers';
import { Skeleton } from './ui/Skeleton';

const ModelViewer3D = React.lazy(() => import('./ModelViewer3D'));

interface DiagramPart {
  id: string;
  shortLabel: string;
  name: string;
  specs: string[];
  description: string;
  cx: number;
  cy: number;
}

const DIAGRAM_PARTS: DiagramPart[] = [
  {
    id: 'extruder',
    shortLabel: 'Direct-Drive Extruder',
    name: 'Single Direct-Drive Extruder & 300°C Hotend',
    specs: [
      'Single direct-drive extruder',
      '300°C max all-metal hotend',
      'Air-cooled thermal break and part cooling',
      'Supports standard and engineering thermoplastics'
    ],
    description:
      'Compact single direct-drive toolhead with an air-cooled 300°C all-metal hotend, designed for reliable extrusion across rigid and flexible filaments.',
    cx: 200,
    cy: 158
  },
  {
    id: 'x-y-motion',
    shortLabel: 'CoreXY Motion',
    name: 'CoreXY Motion & Linear Guide Rails',
    specs: [
      'CoreXY belt path architecture',
      'Linear guide rails on X and Y axes',
      'Stepper-driven motion hardware',
      '300 × 300 × 350 mm build envelope'
    ],
    description:
      'CoreXY kinematics paired with linear guide rails minimize moving gantry mass while maintaining rigid mechanical guidance.',
    cx: 200,
    cy: 116
  },
  {
    id: 'frame',
    shortLabel: 'Welded Frame',
    name: 'Welded Metal Frame & Enclosed Body',
    specs: [
      'Welded metal structural frame',
      'Fully enclosed metal body',
      'Internal chamber lighting',
      'Built for workshop and lab environments'
    ],
    description:
      'A welded metal frame and enclosed metal body provide structural rigidity, reduce ambient drafts, and illuminate the build area.',
    cx: 342,
    cy: 92
  },
  {
    id: 'z-axis',
    shortLabel: 'Ball Screw Z-Axis',
    name: 'Ball Screw Z-Axis Assembly',
    specs: [
      'Ball screw Z-axis drive',
      'Guided vertical bed motion',
      'Supports 350 mm vertical build height',
      'Consistent layer-to-layer repeatability'
    ],
    description:
      'Rigid vertical stage driven by a ball screw Z-axis for stable platform positioning throughout tall builds.',
    cx: 86,
    cy: 245
  },
  {
    id: 'build-plate',
    shortLabel: '100°C Heated Bed',
    name: '100°C Heated Bed & Auto Bed Leveling',
    specs: [
      '100°C maximum heated bed temperature',
      'Automatic bed leveling',
      '300 × 300 mm printable footprint',
      'Consistent first-layer adhesion'
    ],
    description:
      'Heated build platform rated up to 100°C with automatic bed leveling to streamline repeatable first-layer calibration.',
    cx: 200,
    cy: 226
  },
  {
    id: 'filtration',
    shortLabel: 'Air Cooling & HEPA',
    name: 'Air Cooling & Integrated HEPA Filter',
    specs: [
      'Air-cooled hotend and part cooling',
      'Integrated HEPA filtration unit',
      'Enclosed chamber airflow management',
      'Filter rating pending final confirmation'
    ],
    description:
      'Air-cooled extrusion paired with an integrated HEPA filter inside the enclosed metal chassis for cleaner lab operation.',
    cx: 304,
    cy: 174
  },
  {
    id: 'electronics',
    shortLabel: 'Sensor & Electronics',
    name: 'Filament Runout Sensor & Electronics',
    specs: [
      'Integrated filament runout sensor',
      'Industrial controller & stepper drivers',
      'Internal power supply & wiring harness',
      'Controller details pending final sign-off'
    ],
    description:
      'Protected electronics bay housing the motion controller, stepper drivers, power supply, and filament runout detection.',
    cx: 200,
    cy: 328
  }
];

export const InteractiveDiagram: React.FC = () => {
  const [selectedPartId, setSelectedPartId] = useState<string>('extruder');
  const [viewMode, setViewMode] = useState<'schematic' | '3d'>('schematic');
  const { activeAnimations } = useAppMotion();
  const apex300 = PRODUCTS_DATA[0];

  const currentPart = DIAGRAM_PARTS.find((p) => p.id === selectedPartId) || DIAGRAM_PARTS[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center bg-bg-surface/50 rounded-lg border border-border-primary p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-telemetry-nodes opacity-5 pointer-events-none"></div>

      {/* Left Column: Switchable Schematic / 3D Model (7 Cols) */}
      <div className="md:col-span-7 flex flex-col gap-4 relative z-10">
        {/* View Switch */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex rounded-md border border-border-primary bg-bg-base/80 p-1">
            <button
              type="button"
              onClick={() => setViewMode('schematic')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-outfit uppercase tracking-wider transition-colors cursor-pointer',
                viewMode === 'schematic'
                  ? 'bg-brand-primary text-white font-semibold'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Schematic</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-outfit uppercase tracking-wider transition-colors cursor-pointer',
                viewMode === '3d'
                  ? 'bg-brand-primary text-white font-semibold'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D Model</span>
            </button>
          </div>

          {viewMode === 'schematic' && (
            <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted hidden sm:inline">
              300 × 300 × 350 mm Envelope
            </span>
          )}
        </div>

        {viewMode === '3d' ? (
          <Suspense fallback={<Skeleton height={380} className="w-full" />}>
            <ModelViewer3D
              glbUrl={apex300.glbUrl || '/models/apex-300.glb'}
              posterImage={apex300.heroMedia.posterImage}
              alt="APEX 300 Interactive 3D Model"
              viewportClassName="h-[280px] sm:h-[380px]"
            />
          </Suspense>
        ) : (
          <div className="flex justify-center relative select-none rounded-lg border border-border-primary/60 bg-bg-base/50 p-3 sm:p-4">
            <svg
              viewBox="0 0 400 390"
              className="w-full max-w-[420px] h-auto stroke-text-muted fill-none text-text-muted"
              role="img"
              aria-label="APEX 300 mechanical subsystem schematic"
            >
              <defs>
                <radialGradient id="chamberGlow" cx="50%" cy="35%" r="55%">
                  <stop offset="0%" stopColor="#EA580C" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Subtle CAD reference frame */}
              <rect
                x="18"
                y="18"
                width="364"
                height="354"
                rx="6"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="3 4"
                className="opacity-20"
              />

              {/* Build Volume Dimension Guides */}
              <g className="opacity-35 text-text-muted" stroke="currentColor" strokeWidth="0.75">
                <line x1="68" y1="36" x2="332" y2="36" />
                <line x1="68" y1="32" x2="68" y2="40" />
                <line x1="332" y1="32" x2="332" y2="40" />
                <line x1="32" y1="98" x2="32" y2="296" />
                <line x1="28" y1="98" x2="36" y2="98" />
                <line x1="28" y1="296" x2="36" y2="296" />
              </g>
              <text
                x="200"
                y="31"
                textAnchor="middle"
                className="fill-text-muted text-[8px] font-mono tracking-wider stroke-none opacity-65"
              >
                X/Y: 300 × 300 MM
              </text>
              <text
                x="24"
                y="198"
                textAnchor="middle"
                transform="rotate(-90 24 198)"
                className="fill-text-muted text-[8px] font-mono tracking-wider stroke-none opacity-65"
              >
                Z: 350 MM
              </text>

              {/* Welded Metal Frame & Enclosed Body */}
              <g
                className={cn(
                  'transition-all duration-300',
                  selectedPartId === 'frame' ? 'stroke-brand-primary' : 'stroke-text-secondary/60'
                )}
              >
                {/* Outer metal enclosure */}
                <rect x="48" y="48" width="304" height="310" rx="6" strokeWidth="2" />
                {/* Inner structural wall */}
                <rect x="58" y="58" width="284" height="290" rx="3" strokeWidth="1" className="opacity-45" />
                {/* Top lid / hinges */}
                <rect x="108" y="42" width="28" height="6" rx="1" strokeWidth="1.2" />
                <rect x="264" y="42" width="28" height="6" rx="1" strokeWidth="1.2" />
                {/* Bottom leveling feet / casters */}
                <rect x="66" y="358" width="18" height="8" rx="2" strokeWidth="1.2" />
                <rect x="316" y="358" width="18" height="8" rx="2" strokeWidth="1.2" />
                {/* Chamber glow */}
                <rect
                  x="64"
                  y="92"
                  width="272"
                  height="208"
                  rx="3"
                  fill="url(#chamberGlow)"
                  className={cn(
                    'transition-opacity duration-300 stroke-none',
                    selectedPartId === 'frame' || selectedPartId === 'extruder' ? 'opacity-100' : 'opacity-40'
                  )}
                />
                {/* Chamber lighting strip */}
                <line
                  x1="96"
                  y1="72"
                  x2="304"
                  y2="72"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className={cn(
                    'transition-colors duration-300',
                    selectedPartId === 'frame' ? 'stroke-brand-accent' : 'stroke-text-muted/40'
                  )}
                />
              </g>

              {/* Build Chamber Envelope */}
              <rect
                x="72"
                y="98"
                width="256"
                height="198"
                rx="2"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeDasharray="3 3"
                className="opacity-25"
              />

              {/* Ball Screw Z-Axis Columns */}
              <g
                className={cn(
                  'transition-colors duration-300',
                  selectedPartId === 'z-axis' ? 'stroke-brand-primary' : 'stroke-text-secondary/60'
                )}
              >
                {/* Left Z rail + ball screw */}
                <line x1="86" y1="98" x2="86" y2="296" strokeWidth="2.5" />
                <line x1="86" y1="104" x2="86" y2="292" strokeWidth="4.5" strokeDasharray="2 3" className="opacity-65" />
                <rect x="79" y="218" width="14" height="16" rx="2" strokeWidth="1.3" className="fill-bg-base" />

                {/* Right Z rail + ball screw */}
                <line x1="314" y1="98" x2="314" y2="296" strokeWidth="2.5" />
                <line x1="314" y1="104" x2="314" y2="292" strokeWidth="4.5" strokeDasharray="2 3" className="opacity-65" />
                <rect x="307" y="218" width="14" height="16" rx="2" strokeWidth="1.3" className="fill-bg-base" />
              </g>

              {/* CoreXY Motion & Linear Guide Rails */}
              <g
                className={cn(
                  'transition-colors duration-300',
                  selectedPartId === 'x-y-motion' ? 'stroke-brand-primary' : 'stroke-text-secondary/70'
                )}
              >
                {/* Y-axis side rails */}
                <line x1="68" y1="108" x2="332" y2="108" strokeWidth="1.5" className="opacity-65" />
                {/* X-axis linear guide rail */}
                <line x1="72" y1="118" x2="328" y2="118" strokeWidth="3" />
                {/* Corner pulleys */}
                <circle cx="72" cy="112" r="5" strokeWidth="1.5" className="fill-bg-base" />
                <circle cx="328" cy="112" r="5" strokeWidth="1.5" className="fill-bg-base" />
                {/* Animated CoreXY belt trace */}
                <motion.line
                  x1="77"
                  y1="112"
                  x2="323"
                  y2="112"
                  strokeWidth="1.4"
                  strokeDasharray="6 4"
                  animate={
                    activeAnimations && selectedPartId === 'x-y-motion'
                      ? { strokeDashoffset: [0, -20] }
                      : { strokeDashoffset: 0 }
                  }
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                />
              </g>

              {/* Single Direct-Drive Extruder & 300°C Hotend */}
              <g
                className={cn(
                  'transition-colors duration-300',
                  selectedPartId === 'extruder' ? 'stroke-brand-primary' : 'stroke-text-secondary/80'
                )}
              >
                {/* Carriage plate */}
                <rect x="174" y="110" width="52" height="16" rx="2" strokeWidth="1.5" className="fill-bg-base" />
                {/* Direct-drive motor + body */}
                <rect x="180" y="126" width="40" height="32" rx="3" strokeWidth="1.8" className="fill-bg-base" />
                {/* Heatsink fins */}
                <line x1="186" y1="136" x2="214" y2="136" strokeWidth="1" className="opacity-60" />
                <line x1="186" y1="142" x2="214" y2="142" strokeWidth="1" className="opacity-60" />
                <line x1="186" y1="148" x2="214" y2="148" strokeWidth="1" className="opacity-60" />
                {/* 300°C All-metal nozzle */}
                <path d="M194,158 L197,172 L203,172 L206,158 Z" strokeWidth="1.5" className="fill-bg-base" />
                {selectedPartId === 'extruder' && (
                  <circle cx="200" cy="173" r="3" className="fill-brand-accent stroke-none opacity-80" />
                )}
              </g>

              {/* 100°C Heated Bed & Auto Bed Leveling */}
              <g
                className={cn(
                  'transition-colors duration-300',
                  selectedPartId === 'build-plate' ? 'stroke-brand-primary' : 'stroke-text-secondary/75'
                )}
              >
                {/* Build surface */}
                <rect x="102" y="220" width="196" height="8" rx="1.5" strokeWidth="1.8" className="fill-bg-base" />
                {/* Bed heater block & support */}
                <line x1="112" y1="232" x2="288" y2="232" strokeWidth="1.4" strokeDasharray="4 3" className="opacity-70" />
                <path d="M88,226 L102,226 M298,226 L312,226" strokeWidth="2" />
              </g>

              {/* Air Cooling & Integrated HEPA Filter */}
              <g
                className={cn(
                  'transition-colors duration-300',
                  selectedPartId === 'filtration' ? 'stroke-brand-primary' : 'stroke-text-secondary/60'
                )}
              >
                <rect x="286" y="152" width="36" height="44" rx="2.5" strokeWidth="1.5" className="fill-bg-base" />
                <line x1="292" y1="162" x2="316" y2="162" strokeWidth="1.1" />
                <line x1="292" y1="170" x2="316" y2="170" strokeWidth="1.1" />
                <line x1="292" y1="178" x2="316" y2="178" strokeWidth="1.1" />
                <line x1="292" y1="186" x2="316" y2="186" strokeWidth="1.1" />
                {selectedPartId === 'filtration' && (
                  <motion.path
                    d="M276,174 L283,174 M276,166 L283,166 M276,182 L283,182"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    animate={activeAnimations ? { x: [0, 3, 0], opacity: [0.5, 1, 0.5] } : undefined}
                    transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                  />
                )}
              </g>

              {/* Electronics Bay & Filament Runout Sensor */}
              <g
                className={cn(
                  'transition-colors duration-300',
                  selectedPartId === 'electronics' ? 'stroke-brand-primary' : 'stroke-text-secondary/60'
                )}
              >
                <rect x="74" y="308" width="252" height="34" rx="3" strokeWidth="1.5" className="fill-bg-base/80" />
                <rect x="92" y="317" width="48" height="16" rx="1.5" strokeWidth="1.1" />
                <rect x="152" y="317" width="96" height="16" rx="1.5" strokeWidth="1.1" />
                <rect x="260" y="317" width="48" height="16" rx="1.5" strokeWidth="1.1" />
              </g>

              {/* Interactive Hotspots */}
              {DIAGRAM_PARTS.map((part) => {
                const isSelected = part.id === selectedPartId;
                return (
                  <g
                    key={part.id}
                    onClick={() => setSelectedPartId(part.id)}
                    className="cursor-pointer group"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${part.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedPartId(part.id);
                      }
                    }}
                  >
                    {isSelected && activeAnimations && (
                      <motion.circle
                        cx={part.cx}
                        cy={part.cy}
                        r={12}
                        className="fill-brand-primary/15 stroke-brand-primary"
                        strokeWidth="1"
                        animate={{ scale: [1, 1.35, 1], opacity: [0.8, 0.2, 0.8] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                        style={{ transformOrigin: `${part.cx}px ${part.cy}px` }}
                      />
                    )}
                    <circle
                      cx={part.cx}
                      cy={part.cy}
                      r={isSelected ? 10 : 7}
                      className={cn(
                        'transition-all duration-300',
                        isSelected
                          ? 'fill-brand-primary/25 stroke-brand-primary'
                          : 'fill-bg-base stroke-text-secondary group-hover:stroke-brand-primary'
                      )}
                      strokeWidth="1.6"
                    />
                    <circle
                      cx={part.cx}
                      cy={part.cy}
                      r="3"
                      className={cn(
                        'transition-colors',
                        isSelected ? 'fill-brand-primary' : 'fill-text-secondary group-hover:fill-brand-primary'
                      )}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </div>

      {/* Component Details (5 Cols) */}
      <div className="md:col-span-5 space-y-5 relative z-10">
        <div className="flex flex-wrap gap-1.5">
          {DIAGRAM_PARTS.map((part) => (
            <button
              key={part.id}
              type="button"
              onClick={() => setSelectedPartId(part.id)}
              className={cn(
                'px-2.5 py-1 rounded text-[10px] font-outfit uppercase tracking-wider border transition-colors cursor-pointer',
                selectedPartId === part.id
                  ? 'bg-brand-primary/10 border-brand-primary text-brand-primary font-semibold'
                  : 'border-border-primary text-text-muted hover:text-text-primary'
              )}
            >
              {part.shortLabel}
            </button>
          ))}
        </div>

        <div className="border-t border-border-primary/60 pt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPart.id}
              initial={activeAnimations ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={activeAnimations ? { opacity: 0, y: -6 } : undefined}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="space-y-3"
            >
              <h3 className="font-outfit text-lg font-bold text-text-primary">
                {currentPart.name}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                {currentPart.description}
              </p>
              <ul className="space-y-1.5 pt-2">
                {currentPart.specs.map((spec, idx) => (
                  <li key={idx} className="text-xs text-text-secondary flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary flex-shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDiagram;
