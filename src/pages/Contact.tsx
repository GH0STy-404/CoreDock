import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Clock, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import SEO from '../components/SEO';
import { SectionTitle } from '../components/ui/SectionTitle';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'purchase';

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState(
    BRAND_CONFIG.enquiryTypes.some((t) => t.value === initialType) ? initialType : 'purchase'
  );
  const [requirements, setRequirements] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Simple honeypot spam check
    if (honeypot.trim() !== '') {
      return;
    }

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please fill in your name, email address, and phone number.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // Fallback mailto/local confirmation until backend CRM endpoint is connected
    setSubmitted(true);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setRequirements('');
  };

  return (
    <div className="space-y-12">
      <SEO
        title="Request a Quote & Contact | CoreDock Lab"
        description="Contact CoreDock Lab for APEX 300 purchase enquiries, demonstrations, technical consultations, or dealership partnerships."
      />

      <SectionTitle
        title="Request a Quote & Contact"
        tagline="Enquiries"
        subtitle="Get in touch with CoreDock Lab regarding APEX 300, product demonstrations, technical consultations, or dealership opportunities."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Genuine Contact Info (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard hoverEffect={false} className="space-y-5">
            <h2 className="font-outfit text-sm font-bold uppercase tracking-wider text-brand-primary">
              CoreDock Lab Contact Details
            </h2>

            <div className="space-y-4 text-xs text-text-secondary">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-outfit text-text-muted uppercase block">Location</span>
                  <span className="text-text-primary">{BRAND_CONFIG.contact.address}</span>
                </div>
              </div>

              <div className="flex gap-3 border-t border-border-primary/40 pt-3">
                <Mail className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-outfit text-text-muted uppercase block">Email</span>
                  <a
                    href={`mailto:${BRAND_CONFIG.contact.email}`}
                    className="text-text-primary hover:text-brand-primary transition-colors"
                  >
                    {BRAND_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-3 border-t border-border-primary/40 pt-3">
                <Clock className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-outfit text-text-muted uppercase block">Business Hours</span>
                  <span className="text-text-primary">{BRAND_CONFIG.contact.hours}</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right: Unified Short Enquiry Workflow (7 Cols) */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-border-primary rounded-lg bg-bg-surface/30 p-6 space-y-5"
          >
            <div className="border-b border-border-primary/60 pb-3">
              <h2 className="font-outfit text-base font-bold text-text-primary">
                Enquiry Form
              </h2>
              <p className="text-xs text-text-muted mt-0.5">
                Fields marked with * are required.
              </p>
            </div>

            {/* Honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website_url">Website</label>
              <input
                id="website_url"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enquiry-name" className="text-[11px] font-outfit text-text-secondary uppercase block mb-1.5 font-semibold">
                  Name *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full bg-bg-base border border-border-primary rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-primary transition-colors placeholder:text-text-muted"
                />
              </div>

              <div>
                <label htmlFor="enquiry-company" className="text-[11px] font-outfit text-text-secondary uppercase block mb-1.5 font-semibold">
                  Company (Optional)
                </label>
                <input
                  id="enquiry-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company or institution"
                  className="w-full bg-bg-base border border-border-primary rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-primary transition-colors placeholder:text-text-muted"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enquiry-email" className="text-[11px] font-outfit text-text-secondary uppercase block mb-1.5 font-semibold">
                  Email *
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-bg-base border border-border-primary rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-primary transition-colors placeholder:text-text-muted"
                />
              </div>

              <div>
                <label htmlFor="enquiry-phone" className="text-[11px] font-outfit text-text-secondary uppercase block mb-1.5 font-semibold">
                  Phone *
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="w-full bg-bg-base border border-border-primary rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-primary transition-colors placeholder:text-text-muted"
                />
              </div>
            </div>

            <div>
              <label htmlFor="enquiry-type" className="text-[11px] font-outfit text-text-secondary uppercase block mb-1.5 font-semibold">
                Enquiry Type
              </label>
              <select
                id="enquiry-type"
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                className="w-full bg-bg-base border border-border-primary rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-primary transition-colors cursor-pointer"
              >
                {BRAND_CONFIG.enquiryTypes.map((type) => (
                  <option key={type.value} value={type.value} className="bg-bg-surface text-text-primary">
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="enquiry-requirements" className="text-[11px] font-outfit text-text-secondary uppercase block mb-1.5 font-semibold">
                Requirements
              </label>
              <textarea
                id="enquiry-requirements"
                rows={4}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Share your target materials, part dimensions, or questions about APEX 300..."
                className="w-full bg-bg-base border border-border-primary rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-primary transition-colors resize-none placeholder:text-text-muted"
              />
            </div>

            <p className="text-[11px] text-text-muted leading-relaxed">
              Privacy notice: Your contact details are used only to respond to your enquiry about CoreDock Lab products and services.
            </p>

            {errorMessage && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 rounded p-3 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {submitted ? (
              <div className="bg-brand-primary/10 border border-brand-primary text-brand-primary rounded p-4 text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Enquiry recorded</div>
                  <p className="mt-0.5 text-text-secondary">
                    Thank you for contacting CoreDock Lab. You can also reach us directly at{' '}
                    <a href={`mailto:${BRAND_CONFIG.contact.email}`} className="text-brand-primary underline">
                      {BRAND_CONFIG.contact.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <Button type="submit" variant="primary" glow className="w-full py-2.5 justify-center">
                Submit Enquiry
              </Button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
