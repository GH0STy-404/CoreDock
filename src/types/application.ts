export type ApplicationCategory =
  | 'Jigs & Fixtures'
  | 'Product Development'
  | 'Functional Parts'
  | 'Robotics & Automation'
  | 'Educational Labs'
  | 'Small-Batch Manufacturing';

export interface Application {
  id: string;
  title: string;
  category: ApplicationCategory;
  description: string;
  sampleSpecs: {
    machine: string;
    material: string;
    printDuration: string;
    layerHeight: string;
    weight: string;
    dimensions: string;
    isVerifiedSample: boolean;
  };
  useCaseFocus: string;
  engineeringNotes: string;
}
