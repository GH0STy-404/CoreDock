import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers, Cpu, Wrench } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { PRODUCTS_DATA } from '../data/printers';
import { MATERIALS_DATA } from '../data/materials';
import { APPLICATIONS_DATA } from '../data/applications';
import { useAppMotion } from '../providers/MotionProvider';
import { fadeInUp, staggerContainer } from '../animations/fade';
import SEO from '../components/SEO';
import Button from '../components/ui/Button';
import TechBadge from '../components/ui/TechBadge';
import GlassCard from '../components/ui/GlassCard';
import InteractiveDiagram from '../components/InteractiveDiagram';
import { MotionSection } from '../components/ui/MotionSection';

export const Home: React.FC = () => {
  const apex300 = PRODUCTS_DATA[0];
  const { activeAnimations } = useAppMotion();

  const featuredSpecs = [
    { label: 'Build Volume', value: '300 × 300 × 350 mm' },
    { label: 'Max Nozzle', value: '300°C' },
    { label: 'Max Bed', value: '100°C' },
    { label: 'Architecture', value: 'CoreXY' }
  ];

  return (
    <div className="space-y-16 sm:space-y-20">
      <SEO
        title="CoreDock Lab | Industrial Manufacturing Systems"
        description="CoreDock Lab develops industrial machines for professional prototyping, engineering, and manufacturing. Introducing APEX 300, our first industrial CoreXY 3D printer."
      />

      {/* 1. BRAND HERO & FEATURED PRODUCT */}
      <section className="pt-2 sm:pt-4 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Manufacturer Headline & Copy */}
          <motion.div
            variants={staggerContainer(0.08, 0.05)}
            initial={activeAnimations ? 'hidden' : false}
            animate="visible"
            className="lg:col-span-5 space-y-5"
          >
            <motion.div variants={fadeInUp(0.4, 0, 14)} className="inline-flex items-center gap-2 px-3 py-1 rounded border border-brand-primary/30 bg-brand-primary/5 text-brand-primary text-[11px] font-outfit font-semibold tracking-wider uppercase">
              <span className="relative flex h-2 w-2">
                {activeAnimations && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
              </span>
              <span>Introducing APEX 300</span>
            </motion.div>

            <motion.div variants={fadeInUp(0.45, 0, 18)} className="space-y-2">
              <h1 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-text-primary">
                Industrial manufacturing systems.
              </h1>
              <p className="font-outfit font-semibold text-xl sm:text-2xl text-brand-primary">
                Engineered for production.
              </p>
            </motion.div>

            <motion.p variants={fadeInUp(0.45, 0, 16)} className="text-text-secondary text-sm leading-relaxed">
              CoreDock Lab develops industrial machines for professional prototyping, engineering and manufacturing. Introducing our first industrial CoreXY 3D printer, APEX 300.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeInUp(0.45, 0, 16)} className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/products">
                <Button variant="primary" glow className="px-5 py-2.5 text-xs">
                  <span>Explore Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
              <Link to="/products/apex-300">
                <Button variant="outline" className="px-5 py-2.5 text-xs">
                  Discover APEX 300
                </Button>
              </Link>
            </motion.div>

            {/* Featured APEX 300 Spec Strip */}
            <motion.div variants={fadeInUp(0.45, 0, 14)} className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-border-primary/60">
              {featuredSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="space-y-0.5 rounded px-2 py-1.5 -mx-2 hover:bg-bg-surface/50 transition-colors duration-200"
                >
                  <div className="text-[10px] font-outfit uppercase tracking-wider text-text-muted">
                    {spec.label}
                  </div>
                  <div className="text-xs font-mono font-semibold text-text-primary">
                    {spec.value}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Featured Product Render */}
          <motion.div
            variants={fadeInUp(0.55, 0.15, 20)}
            initial={activeAnimations ? 'hidden' : false}
            animate="visible"
            className="lg:col-span-7"
          >
            <div className="relative rounded-lg border border-border-glass bg-bg-surface/60 overflow-hidden shadow-orange-glow">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-border-primary/60 bg-bg-base/70">
                <span className="text-[11px] font-outfit font-semibold uppercase tracking-wider text-text-primary flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                  <span>Introducing APEX 300 — First Release</span>
                </span>
                <span className="text-[10px] font-mono text-brand-primary uppercase">
                  Industrial CoreXY
                </span>
              </div>
              <div className="aspect-[4/3] bg-bg-base/50 flex items-center justify-center overflow-hidden">
                <img
                  src={apex300.heroMedia.posterImage}
                  alt="CoreDock Lab APEX 300 Industrial CoreXY 3D Printer"
                  className="w-full h-full object-contain p-4 transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PRODUCT LINEUP (APEX 300 + UNDERSTATED FUTURE TEASER) */}
      <MotionSection className="space-y-8 pt-10 sm:pt-12 border-t border-border-primary/60">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-outfit text-xs font-semibold tracking-wide text-brand-primary uppercase block mb-1">
              Machine Portfolio
            </span>
            <h2 className="font-outfit text-2xl font-bold text-text-primary">
              Current &amp; Planned Systems
            </h2>
          </div>
          <Link to="/products" className="group text-xs font-outfit font-semibold text-brand-primary hover:underline flex items-center gap-1">
            <span>View Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary First-Release Card: APEX 300 */}
          <GlassCard className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <TechBadge variant="primary">{apex300.releaseStatus}</TechBadge>
                <span className="text-[11px] font-mono text-text-muted">{apex300.category}</span>
              </div>
              <div>
                <h3 className="font-outfit text-xl font-bold text-text-primary">{apex300.name}</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  {apex300.description}
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {apex300.features.slice(0, 4).map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-text-secondary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-primary flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border-primary/50">
              <Link to="/products/apex-300">
                <Button variant="primary" size="sm">
                  Discover APEX 300
                </Button>
              </Link>
              <Link to={apex300.quoteCta.to}>
                <Button variant="outline" size="sm">
                  Request a Quote
                </Button>
              </Link>
            </div>
          </GlassCard>

          {/* Understated Future-Machine Teaser */}
          <GlassCard dashed className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <TechBadge variant="outline">Future Machines Planned</TechBadge>
              <h3 className="font-outfit text-lg font-bold text-text-primary">
                Expanding the CoreDock Portfolio
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                CoreDock Lab is architected as a multi-machine industrial platform. Additional manufacturing categories are planned after APEX 300:
              </p>
              <ul className="space-y-2.5 text-xs text-text-secondary">
                {BRAND_CONFIG.futureDirections.map((dir) => (
                  <li key={dir.id} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 flex-shrink-0" />
                    <span>
                      <strong className="text-text-primary font-medium">{dir.title}:</strong> {dir.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-border-primary/50">
              <Link to="/contact?type=consultation" className="group/link text-xs font-outfit font-semibold text-brand-primary hover:underline inline-flex items-center gap-1.5">
                <span>Register interest for future system updates</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
              </Link>
            </div>
          </GlassCard>
        </div>
      </MotionSection>

      {/* 3. ENGINEERING TECHNOLOGY */}
      <MotionSection className="space-y-8 pt-10 sm:pt-12 border-t border-border-primary/60">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-outfit text-xs font-semibold tracking-wide text-brand-primary uppercase block mb-1">
              Engineering Architecture
            </span>
            <h2 className="font-outfit text-2xl font-bold text-text-primary">
              Mechanical Subsystems
            </h2>
            <p className="text-xs text-text-secondary mt-1 max-w-xl">
              Select a subsystem on the schematic to inspect the verified mechanical modules of APEX 300.
            </p>
          </div>
          <Link to="/technology" className="group text-xs font-outfit font-semibold text-brand-primary hover:underline flex items-center gap-1">
            <span>Explore Technology</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <InteractiveDiagram />
      </MotionSection>

      {/* 4. MATERIALS & APPLICATIONS */}
      <MotionSection className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch pt-10 sm:pt-12 border-t border-border-primary/60">
        {/* Materials Preview */}
        <GlassCard className="space-y-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-primary">
              <Layers className="w-4 h-4" />
              <span className="font-outfit text-xs font-semibold uppercase tracking-wider">Materials Lab</span>
            </div>
            <h3 className="font-outfit text-xl font-bold text-text-primary">
              APEX 300 Target Material Grades
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Compatible polymers within APEX 300’s 300°C nozzle and 100°C heated bed limits, clearly separating validated profiles from planned testing.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {MATERIALS_DATA.map((mat) => (
                <span
                  key={mat.id}
                  className="px-2.5 py-1 rounded border border-border-primary bg-bg-base text-[11px] font-mono text-text-primary hover:border-brand-primary hover:-translate-y-0.5 transition-all duration-200"
                >
                  {mat.name.split(' (')[0]}
                </span>
              ))}
            </div>
          </div>
          <div className="pt-4 border-t border-border-primary/50">
            <Link to="/materials" className="group/link text-xs font-outfit font-semibold text-brand-primary hover:underline inline-flex items-center gap-1.5">
              <span>Explore Material Compatibility</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
            </Link>
          </div>
        </GlassCard>

        {/* Applications Preview */}
        <GlassCard className="space-y-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-primary">
              <Wrench className="w-4 h-4" />
              <span className="font-outfit text-xs font-semibold uppercase tracking-wider">Industrial Applications</span>
            </div>
            <h3 className="font-outfit text-xl font-bold text-text-primary">
              Practical Workshop &amp; Engineering Use Cases
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Designed for jigs and fixtures, engineering prototypes, functional parts, robotics tooling, educational labs, and small-batch manufacturing.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {APPLICATIONS_DATA.slice(0, 6).map((app) => (
                <div
                  key={app.id}
                  className="px-2.5 py-1.5 rounded border border-border-primary/70 bg-bg-base text-[11px] text-text-secondary hover:border-brand-primary/60 hover:text-text-primary transition-colors duration-200"
                >
                  {app.category}
                </div>
              ))}
            </div>
          </div>
          <div className="pt-4 border-t border-border-primary/50">
            <Link to="/applications" className="group/link text-xs font-outfit font-semibold text-brand-primary hover:underline inline-flex items-center gap-1.5">
              <span>View Applications</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
            </Link>
          </div>
        </GlassCard>
      </MotionSection>

      {/* 5. COMPANY DEVELOPMENT & CONTACT CTA */}
      <MotionSection>
        <GlassCard className="sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-brand-primary">
                <Cpu className="w-4 h-4" />
                <span className="font-outfit text-xs font-semibold uppercase tracking-wider">
                  CoreDock Lab — {BRAND_CONFIG.headquarters}
                </span>
              </div>
              <h2 className="font-outfit text-xl sm:text-2xl font-bold text-text-primary">
                Built from concept and CAD to welded frame and testing
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Learn about our engineering development process, meet the founders, or get in touch for a quote, demonstration, or technical consultation on APEX 300.
              </p>
            </div>
            <div className="md:col-span-4 flex flex-wrap items-center md:justify-end gap-3">
              <Link to="/about">
                <Button variant="outline" size="sm">
                  About CoreDock Lab
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="primary" size="sm" glow>
                  Request a Quote
                </Button>
              </Link>
            </div>
          </div>
        </GlassCard>
      </MotionSection>
    </div>
  );
};

export default Home;
