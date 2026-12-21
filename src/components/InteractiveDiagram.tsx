import React, { useState } from 'react';
import { cn } from '../utils/cn';

interface DiagramPart {
  id: string;
  name: string;
  specs: string[];
  description: string;
  cx: number;
  cy: number;
}

const DIAGRAM_PARTS: DiagramPart[] = [
  {
    id: 'extruder',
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
    cy: 160
  },
  {
    id: 'x-y-motion',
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
    cy: 120
  },
  {
    id: 'frame',
    name: 'Welded Metal Frame & Enclosed Body',
    specs: [
      'Welded metal structural frame',
      'Fully enclosed metal body',
      'Internal chamber lighting',
      'Built for workshop and lab environments'
    ],
    description:
      'A welded metal frame and enclosed metal body provide structural rigidity, reduce ambient drafts, and illuminate the build area.',
    cx: 340,
    cy: 120
  },
  {
    id: 'z-axis',
    name: 'Ball Screw Z-Axis Assembly',
    specs: [
      'Ball screw Z-axis drive',
      'Guided vertical bed motion',
      'Supports 350 mm vertical build height',
      'Consistent layer-to-layer repeatability'
    ],
    description:
      'Rigid vertical stage driven by a ball screw Z-axis for stable platform positioning throughout tall builds.',
    cx: 85,
    cy: 260
  },
  {
    id: 'build-plate',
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
    cy: 220
  },
  {
    id: 'filtration',
    name: 'Air Cooling & Integrated HEPA Filter',
    specs: [
      'Air-cooled hotend and part cooling',
      'Integrated HEPA filtration unit',
      'Enclosed chamber airflow management',
      'Filter rating pending final confirmation'
    ],
    description:
      'Air-cooled extrusion paired with an integrated HEPA filter inside the enclosed metal chassis for cleaner lab operation.',
    cx: 260,
    cy: 170
  },
  {
    id: 'electronics',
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
    cy: 330
  }
];

export const InteractiveDiagram: React.FC = () => {
  const [selectedPartId, setSelectedPartId] = useState<string>('extruder');

  const currentPart = DIAGRAM_PARTS.find((p) => p.id === selectedPartId) || DIAGRAM_PARTS[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-bg-surface/50 rounded-lg border border-border-primary p-6 relative">
      <div className="absolute inset-0 bg-telemetry-nodes opacity-5 pointer-events-none"></div>

      {/* Interactive Architecture Schematic (7 Cols) */}
      <div className="md:col-span-7 flex justify-center relative select-none">
        <svg
          viewBox="0 0 400 400"
          className="w-full max-w-[380px] h-auto stroke-text-muted fill-none text-text-muted"
          role="img"
          aria-label="APEX 300 mechanical subsystem diagram"
        >
          <rect x="20" y="20" width="360" height="360" rx="4" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="opacity-10" />

          {/* Welded Metal Frame */}
          <rect
            x="50"
            y="60"
            width="300"
            height="300"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.5"
            className={cn('transition-colors duration-300', (selectedPartId === 'frame' || selectedPartId === 'electronics') && 'stroke-brand-primary')}
          />

          <rect x="65" y="100" width="270" height="210" rx="3" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-20" />

          {/* CoreXY Rails */}
          <line x1="60" y1="120" x2="340" y2="120" stroke="currentColor" strokeWidth="2.5" className={cn('transition-colors duration-300', selectedPartId === 'x-y-motion' && 'stroke-brand-primary')} />

          {/* Ball Screw Z-Axis */}
          <line x1="85" y1="100" x2="85" y2="310" stroke="currentColor" strokeWidth="2.5" className={cn('transition-colors duration-300', selectedPartId === 'z-axis' && 'stroke-brand-primary')} />
          <line x1="315" y1="100" x2="315" y2="310" stroke="currentColor" strokeWidth="2.5" className={cn('transition-colors duration-300', selectedPartId === 'z-axis' && 'stroke-brand-primary')} />

          {/* Single Direct-Drive Extruder */}
          <rect
            x="178"
            y="135"
            width="44"
            height="38"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
            className={cn('transition-colors duration-300', selectedPartId === 'extruder' && 'stroke-brand-primary')}
          />
          <path d="M196,173 L198,181 L202,181 L204,173" stroke="currentColor" strokeWidth="1.5" className={cn('transition-colors', selectedPartId === 'extruder' && 'stroke-brand-primary')} />

          {/* Heated Bed */}
          <line
            x1="100"
            y1="220"
            x2="300"
            y2="220"
            stroke="currentColor"
            strokeWidth="3"
            className={cn('transition-colors duration-300', selectedPartId === 'build-plate' && 'stroke-brand-primary')}
          />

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
                <circle
                  cx={part.cx}
                  cy={part.cy}
                  r={isSelected ? 11 : 7}
                  className={cn(
                    'transition-all duration-300',
                    isSelected
                      ? 'fill-brand-primary/20 stroke-brand-primary'
                      : 'fill-bg-base stroke-text-secondary group-hover:stroke-brand-primary'
                  )}
                  strokeWidth="1.5"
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
              {part.name.split('&')[0].trim()}
            </button>
          ))}
        </div>

        <div className="space-y-3 border-t border-border-primary/60 pt-4">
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
        </div>
      </div>
    </div>
  );
};

export default InteractiveDiagram;
