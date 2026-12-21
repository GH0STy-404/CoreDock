import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Clock, Scale, Ruler, ArrowRight } from 'lucide-react';
import { APPLICATIONS_DATA } from '../data/applications';
import { ApplicationCategory } from '../types/application';
import SEO from '../components/SEO';
import { SectionTitle } from '../components/ui/SectionTitle';
import { TechBadge } from '../components/ui/TechBadge';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';

const CATEGORIES: Array<'All' | ApplicationCategory> = [
  'All',
  'Jigs & Fixtures',
  'Product Development',
  'Functional Parts',
  'Robotics & Automation',
  'Educational Labs',
  'Small-Batch Manufacturing'
];

export const Applications: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | ApplicationCategory>('All');

  const filteredApps = APPLICATIONS_DATA.filter(
    (app) => activeFilter === 'All' || app.category === activeFilter
  );

  return (
    <div className="space-y-12">
      <SEO
        title="Industrial Applications | CoreDock Lab"
        description="Explore industrial prototyping and manufacturing use cases for CoreDock Lab’s APEX 300 CoreXY 3D printer."
      />

      <SectionTitle
        title="Industrial Applications"
        tagline="Use Cases"
        subtitle="Practical engineering, prototyping, and workshop applications supported by the APEX 300 platform. Printed sample logs will be published with measured part data."
      />

      {/* Category Filters */}
      <div className="flex gap-2 flex-wrap justify-center border-b border-border-primary/60 pb-6">
        {CATEGORIES.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`px-3 py-1.5 text-[10px] font-outfit tracking-wider uppercase border rounded transition-colors cursor-pointer ${
              activeFilter === filter
                ? 'bg-brand-primary/10 border-brand-primary text-brand-primary font-semibold'
                : 'border-border-primary text-text-muted hover:text-text-primary'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Applications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredApps.map((app) => (
          <GlassCard key={app.id} className="flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <TechBadge variant="primary">{app.category}</TechBadge>
                <span className="text-[10px] font-mono text-text-muted uppercase">
                  {app.sampleSpecs.isVerifiedSample ? 'Verified Print Sample' : 'Target Use Case'}
                </span>
              </div>

              <div>
                <h2 className="font-outfit font-bold text-lg text-text-primary">
                  {app.title}
                </h2>
                <p className="text-xs text-text-secondary leading-relaxed mt-2">
                  {app.description}
                </p>
              </div>

              <div className="border-l-2 border-brand-primary pl-3 py-0.5 space-y-1">
                <div className="text-[11px] font-outfit font-semibold text-text-primary uppercase">
                  Engineering Fit
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {app.engineeringNotes}
                </p>
              </div>
            </div>

            {/* Print Sample Metadata Slots */}
            <div className="bg-bg-base/50 border border-border-primary/60 rounded p-4 grid grid-cols-2 gap-3 text-[11px]">
              <div className="flex items-start gap-2">
                <Layers className="w-3.5 h-3.5 text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[9px] font-outfit text-text-muted uppercase block">Material</span>
                  <span className="font-mono text-text-primary">{app.sampleSpecs.material}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[9px] font-outfit text-text-muted uppercase block">Print Duration</span>
                  <span className="font-mono text-text-primary">{app.sampleSpecs.printDuration}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Scale className="w-3.5 h-3.5 text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[9px] font-outfit text-text-muted uppercase block">Layer Height / Weight</span>
                  <span className="font-mono text-text-primary">
                    {app.sampleSpecs.layerHeight} / {app.sampleSpecs.weight}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Ruler className="w-3.5 h-3.5 text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[9px] font-outfit text-text-muted uppercase block">Envelope / Dimensions</span>
                  <span className="font-mono text-text-primary">{app.sampleSpecs.dimensions}</span>
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Benchmark Sample Request CTA */}
      <div className="border border-border-primary rounded-lg bg-bg-surface/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-outfit font-bold text-base text-text-primary">
            Evaluating APEX 300 for your parts?
          </h3>
          <p className="text-xs text-text-secondary">
            Share your application requirements with our team to discuss material selection and test prints.
          </p>
        </div>
        <Link to="/contact?type=consultation" className="flex-shrink-0">
          <Button variant="primary" size="sm">
            <span>Discuss Your Application</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Applications;
