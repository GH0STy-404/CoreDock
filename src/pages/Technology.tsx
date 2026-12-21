import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Layers, Shield, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { SectionTitle } from '../components/ui/SectionTitle';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { MotionSection, MotionStagger, MotionItem } from '../components/ui/MotionSection';
import InteractiveDiagram from '../components/InteractiveDiagram';

export const Technology: React.FC = () => {
  const pillars = [
    {
      icon: Shield,
      title: 'Structural Rigidity First',
      scope: 'CoreDock Lab Standard',
      description:
        'Machines are built around welded metal frames and metal enclosures rather than lightweight plastic panels, minimizing structural flex during continuous workshop operation.'
    },
    {
      icon: Cpu,
      title: 'CoreXY & Guided Motion',
      scope: 'APEX 300 Architecture',
      description:
        'APEX 300 pairs CoreXY belt kinematics with linear guide rails on X/Y and a ball screw Z-axis, keeping moving mass low and vertical positioning stable.'
    },
    {
      icon: Layers,
      title: 'Controlled Extrusion & Filtration',
      scope: 'APEX 300 Toolhead & Enclosure',
      description:
        'A single direct-drive air-cooled 300°C all-metal hotend, 100°C heated bed with automatic bed leveling, filament runout detection, chamber lighting, and integrated HEPA filtration.'
    }
  ];

  return (
    <div className="space-y-16">
      <SEO
        title="Engineering & Technology | CoreDock Lab"
        description="Explore CoreDock Lab’s company-wide engineering philosophy and the verified mechanical subsystems of the APEX 300 CoreXY 3D printer."
      />

      <SectionTitle
        title="Engineering & Technology"
        tagline="Architecture"
        subtitle="CoreDock Lab designs industrial hardware around rigid metal structures, serviceable motion assemblies, and verified mechanical components."
      />

      {/* Company-wide vs Model-specific pillars */}
      <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <MotionItem key={pillar.title} className="h-full">
              <GlassCard className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded bg-brand-primary/10 text-brand-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase text-text-muted">
                    {pillar.scope}
                  </span>
                </div>
                <h2 className="font-outfit font-bold text-lg text-text-primary">
                  {pillar.title}
                </h2>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </GlassCard>
            </MotionItem>
          );
        })}
      </MotionStagger>

      {/* Interactive Mechanical Diagram */}
      <MotionSection className="space-y-6 pt-8 border-t border-border-primary/60">
        <div>
          <span className="font-outfit text-xs font-semibold tracking-wide text-brand-primary uppercase block mb-1">
            APEX 300 Subsystems
          </span>
          <h2 className="font-outfit text-2xl font-bold text-text-primary">
            Mechanical Module Breakdown
          </h2>
          <p className="text-xs text-text-secondary mt-1 max-w-2xl">
            Inspect each verified subsystem of APEX 300. All module descriptions reflect confirmed hardware rather than unverified or uninstalled components.
          </p>
        </div>

        <InteractiveDiagram />
      </MotionSection>

      {/* CTA */}
      <MotionSection>
        <GlassCard className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-outfit font-bold text-base text-text-primary">
              Want to review the full APEX 300 specification sheet?
            </h3>
            <p className="text-xs text-text-secondary">
              View the interactive 3D model, confirmed hardware specs, and target material compatibility.
            </p>
          </div>
          <Link to="/products/apex-300" className="flex-shrink-0">
            <Button variant="primary" size="sm">
              <span>Discover APEX 300</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </GlassCard>
      </MotionSection>
    </div>
  );
};

export default Technology;
