import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import SEO from '../components/SEO';
import { SectionTitle } from '../components/ui/SectionTitle';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { MotionSection, MotionStagger, MotionItem } from '../components/ui/MotionSection';

export const About: React.FC = () => {
  const founders = [
    {
      name: 'Raj Malvi',
      initials: 'RM',
      role: 'Founder',
      summary:
        'Leading mechanical architecture, hardware development, and product direction for CoreDock Lab and the APEX 300 industrial CoreXY platform.'
    },
    {
      name: 'Kiran',
      initials: 'K',
      role: 'Founder',
      summary:
        'Co-leading engineering execution, system integration, and operational development as CoreDock Lab builds out its manufacturing portfolio.'
    }
  ];

  const journeySteps = [
    {
      stage: '01',
      title: 'Concept',
      detail: 'Defining a rigid, serviceable CoreXY industrial 3D printer architecture for professional workshops.'
    },
    {
      stage: '02',
      title: 'CAD Engineering',
      detail: 'Full mechanical assembly design covering the 300 × 300 × 350 mm build envelope, gantry, and enclosure.'
    },
    {
      stage: '03',
      title: 'Welded Frame & Body',
      detail: 'Fabricating the welded metal structural frame and fully enclosed metal body for stability.'
    },
    {
      stage: '04',
      title: 'Motion Assembly',
      detail: 'Integrating CoreXY linear guide rails, ball screw Z-axis, and single direct-drive extrusion.'
    },
    {
      stage: '05',
      title: 'Electronics & Controls',
      detail: 'Wiring the controller, stepper drivers, 300°C hotend, 100°C heated bed, lighting, and sensors.'
    },
    {
      stage: '06',
      title: 'Prototype & Testing',
      detail: 'Validating mechanical assembly, print reliability, and material profiles ahead of production release.'
    }
  ];

  return (
    <div className="space-y-16">
      <SEO
        title="About CoreDock Lab"
        description="CoreDock Lab is an Indian industrial machinery company developing advanced manufacturing systems, starting with the APEX 300 CoreXY 3D printer."
      />

      <SectionTitle
        title="About CoreDock Lab"
        tagline="Company"
        subtitle="CoreDock Lab is an Indian industrial machinery company focused on developing advanced manufacturing systems for professional applications. APEX 300 is the first product in our planned portfolio."
      />

      {/* Founders */}
      <MotionSection className="space-y-6">
        <h2 className="font-outfit text-xl font-bold text-text-primary">Founders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {founders.map((person) => (
            <GlassCard key={person.name} className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 h-full">
              <div className="w-16 h-16 rounded-lg border border-brand-primary/40 bg-brand-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="font-outfit font-bold text-lg text-brand-primary">
                  {person.initials}
                </span>
              </div>
              <div className="space-y-2">
                <div>
                  <h3 className="font-outfit font-bold text-lg text-text-primary">{person.name}</h3>
                  <span className="text-xs font-mono uppercase tracking-wider text-brand-primary">
                    {person.role}
                  </span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {person.summary}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </MotionSection>

      {/* Real Development Journey */}
      <section className="space-y-6 pt-8 border-t border-border-primary/60">
        <div>
          <span className="font-outfit text-xs font-semibold tracking-wide text-brand-primary uppercase block mb-1">
            Engineering Progress
          </span>
          <h2 className="font-outfit text-2xl font-bold text-text-primary">
            APEX 300 Development Journey
          </h2>
        </div>

        <MotionStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {journeySteps.map((step) => (
            <MotionItem key={step.stage} className="h-full">
              <GlassCard className="p-5 space-y-2 h-full">
                <span className="text-xs font-mono font-bold text-brand-primary">{step.stage}</span>
                <h3 className="font-outfit font-bold text-base text-text-primary">{step.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{step.detail}</p>
              </GlassCard>
            </MotionItem>
          ))}
        </MotionStagger>
      </section>

      {/* Location & CTA */}
      <MotionSection>
        <GlassCard className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-text-secondary">
            <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0" />
            <span>Based in {BRAND_CONFIG.headquarters}</span>
          </div>
          <Link to="/contact">
            <Button variant="primary" size="sm">
              <span>Contact CoreDock Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </GlassCard>
      </MotionSection>
    </div>
  );
};

export default About;
