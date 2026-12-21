import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Wrench, Mail, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import SEO from '../components/SEO';
import { SectionTitle } from '../components/ui/SectionTitle';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { MotionSection, MotionStagger, MotionItem } from '../components/ui/MotionSection';

export const Support: React.FC = () => {
  return (
    <div className="space-y-12">
      <SEO
        title="Support & Resources | CoreDock Lab"
        description="Access CoreDock Lab documentation status, technical support channels, and APEX 300 onboarding resources."
      />

      <SectionTitle
        title="Support & Resources"
        tagline="Customer Support"
        subtitle="Technical documentation, slicer profiles, and direct engineering support for CoreDock Lab systems."
      />

      <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <MotionItem className="h-full">
          <GlassCard className="space-y-4 h-full">
          <div className="p-2 w-fit rounded bg-brand-primary/10 text-brand-primary">
            <FileText className="w-5 h-5" />
          </div>
          <h2 className="font-outfit font-bold text-lg text-text-primary">
            Datasheets &amp; Guides
          </h2>
          <p className="text-xs text-text-secondary leading-relaxed">
            APEX 300 brochures, installation/maintenance guides, footprint drawings, and slicer profiles are being finalized and will be published here once signed off.
          </p>
        </GlassCard>
        </MotionItem>

        <MotionItem className="h-full">
          <GlassCard className="space-y-4 h-full">
          <div className="p-2 w-fit rounded bg-brand-primary/10 text-brand-primary">
            <Wrench className="w-5 h-5" />
          </div>
          <h2 className="font-outfit font-bold text-lg text-text-primary">
            Technical Consultation
          </h2>
          <p className="text-xs text-text-secondary leading-relaxed">
            Need help evaluating APEX 300 for your workshop, materials, or facility power/space requirements? Reach out directly to our engineering team.
          </p>
        </GlassCard>
        </MotionItem>

        <MotionItem className="h-full">
          <GlassCard className="space-y-4 h-full">
          <div className="p-2 w-fit rounded bg-brand-primary/10 text-brand-primary">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="font-outfit font-bold text-lg text-text-primary">
            Direct Contact
          </h2>
          <p className="text-xs text-text-secondary leading-relaxed">
            Email us at{' '}
            <a
              href={`mailto:${BRAND_CONFIG.contact.email}`}
              className="text-brand-primary hover:underline"
            >
              {BRAND_CONFIG.contact.email}
            </a>{' '}
            during business hours ({BRAND_CONFIG.contact.hours}).
          </p>
        </GlassCard>
        </MotionItem>
      </MotionStagger>

      <MotionSection>
        <GlassCard className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-outfit font-bold text-base text-text-primary">
              Submit a Technical or Support Enquiry
            </h3>
            <p className="text-xs text-text-secondary">
              Use our unified enquiry form to request documentation, schedule a demo, or ask technical questions.
            </p>
          </div>
          <Link to="/contact?type=consultation" className="flex-shrink-0">
            <Button variant="primary" size="sm">
              <span>Open Enquiry Form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </GlassCard>
      </MotionSection>
    </div>
  );
};

export default Support;
