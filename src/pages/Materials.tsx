import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, AlertTriangle } from 'lucide-react';
import { MATERIALS_DATA } from '../data/materials';
import { useAppMotion } from '../providers/MotionProvider';
import SEO from '../components/SEO';
import { SectionTitle } from '../components/ui/SectionTitle';
import { GlassCard } from '../components/ui/GlassCard';
import { TechBadge } from '../components/ui/TechBadge';

export const Materials: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Standard' | 'Engineering' | 'Composite'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Validated Profile' | 'Planned Testing'>('All');
  const { activeAnimations } = useAppMotion();

  const filteredMaterials = MATERIALS_DATA.filter((mat) => {
    const matchesSearch =
      mat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mat.applications.some((app) => app.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = activeCategory === 'All' || mat.category === activeCategory;
    const matchesStatus = statusFilter === 'All' || mat.validationStatus === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-12">
      <SEO
        title="Materials Lab | CoreDock Lab"
        description="Explore APEX 300 target material grades within 300°C nozzle and 100°C bed limits, distinguishing validated profiles from planned testing."
      />

      <SectionTitle
        title="Materials Compatibility"
        tagline="Materials Lab"
        subtitle="Target polymer families for APEX 300 within its 300°C all-metal hotend and 100°C heated bed envelope. Validated profiles are separated from grades scheduled for testing."
      />

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center bg-bg-surface/30 border border-border-primary/80 rounded-lg p-4">
        <div className="relative flex items-center bg-bg-base border border-border-primary rounded w-full lg:max-w-xs focus-within:border-brand-primary transition-colors">
          <div className="pl-3 text-text-muted">
            <Search className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search materials or applications..."
            aria-label="Search materials"
            className="w-full bg-transparent border-none text-text-primary text-xs px-3 py-2.5 focus:outline-none placeholder-text-muted"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Standard', 'Engineering', 'Composite'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-[10px] font-outfit tracking-wider uppercase border rounded transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-brand-primary/10 border-brand-primary text-brand-primary font-semibold'
                  : 'border-border-primary text-text-muted hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}

          <span className="hidden sm:inline-block w-[1px] bg-border-primary mx-1" />

          {(['All', 'Validated Profile', 'Planned Testing'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 text-[10px] font-outfit tracking-wider uppercase border rounded transition-colors cursor-pointer ${
                statusFilter === status
                  ? 'bg-brand-primary text-white border-brand-primary font-semibold'
                  : 'border-border-primary text-text-muted hover:text-text-primary'
              }`}
            >
              {status === 'All' ? 'All Statuses' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Abrasion & Grade Notice */}
      <div className="border border-border-primary/80 rounded-lg bg-bg-surface/20 p-4 flex items-start gap-3 text-xs text-text-secondary">
        <AlertTriangle className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
        <p>
          Composite filaments (PA-CF, PA-GF) require an abrasion-resistant hardened nozzle. Specific Nylon, ABS, ASA, and PC grades must be matched to the 300°C max nozzle and 100°C max heated bed limits of APEX 300.
        </p>
      </div>

      {/* Materials Grid */}
      {filteredMaterials.length === 0 ? (
        <div className="text-center py-12 border border-border-primary/60 rounded-lg bg-bg-surface/20">
          <p className="text-sm text-text-secondary">No materials match your current filter criteria.</p>
        </div>
      ) : (
        <motion.div layout={activeAnimations} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredMaterials.map((mat) => (
              <motion.div
                key={mat.id}
                layout={activeAnimations}
                initial={activeAnimations ? { opacity: 0, scale: 0.97 } : false}
                animate={{ opacity: 1, scale: 1 }}
                exit={activeAnimations ? { opacity: 0, scale: 0.97 } : undefined}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="h-full"
              >
                <GlassCard className="flex flex-col justify-between h-full space-y-5">
              <div className="space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <TechBadge
                    variant={
                      mat.category === 'Composite'
                        ? 'accent'
                        : mat.category === 'Engineering'
                        ? 'primary'
                        : 'outline'
                    }
                  >
                    {mat.category}
                  </TechBadge>

                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase border ${
                      mat.validationStatus === 'Validated Profile'
                        ? 'border-brand-primary/50 text-brand-primary bg-brand-primary/5'
                        : 'border-border-primary text-text-muted bg-bg-base/50'
                    }`}
                  >
                    {mat.validationStatus}
                  </span>
                </div>

                <div>
                  <h2 className="font-outfit font-bold text-base text-text-primary">
                    {mat.name}
                  </h2>
                  <p className="text-xs text-text-secondary leading-relaxed mt-2">
                    {mat.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-bg-base/40 border border-border-primary/60 rounded p-3.5 text-xs">
                  <div>
                    <span className="text-[9px] font-outfit text-text-muted uppercase block">Nozzle Temp</span>
                    <span className="font-mono text-text-primary">{mat.nozzleTemp}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-outfit text-text-muted uppercase block">Bed Temp</span>
                    <span className="font-mono text-text-primary">{mat.bedTemp}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[9px] font-outfit text-text-muted uppercase block">Chamber &amp; Enclosure</span>
                    <span className="text-text-secondary">{mat.chamberNote}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[9px] font-outfit text-text-muted uppercase block">Nozzle Requirement</span>
                    <span className="text-text-secondary">{mat.nozzleRequirement}</span>
                  </div>
                </div>
              </div>

              <div className="pt-1 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {mat.applications.map((app) => (
                    <span
                      key={app}
                      className="px-2 py-0.5 rounded bg-bg-base border border-border-primary/70 text-[10px] text-text-secondary"
                    >
                      {app}
                    </span>
                  ))}
                </div>
                <div className="text-[10px] font-mono text-text-muted">
                  Compatible machine: {mat.compatibleMachines.join(', ')}
                </div>
              </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default Materials;
