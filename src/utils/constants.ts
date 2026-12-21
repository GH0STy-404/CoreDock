export const SITE_CONSTANTS = {
  activeLocales: ['en'] as const,
  defaultLocale: 'en' as const,
  supportedCategories: [
    'Jigs & Fixtures',
    'Product Development',
    'Functional Parts',
    'Robotics & Automation',
    'Educational Labs',
    'Small-Batch Manufacturing'
  ] as const,
  enquiryTypes: [
    { value: 'purchase', label: 'Purchase Enquiry' },
    { value: 'demo', label: 'Request a Demo' },
    { value: 'consultation', label: 'Technical Consultation' },
    { value: 'dealership', label: 'Dealership / Partnership' }
  ]
};
