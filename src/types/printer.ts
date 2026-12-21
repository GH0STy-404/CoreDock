export interface PrinterSpec {
  technology: string;
  motionSystem: string;
  frameAndBody: string;
  zAxisAndExtrusion: string;
  buildVolume: string;
  maxNozzleTemp: string;
  maxBedTemp: string;
  enclosure: string;
  bedLeveling: string;
  filamentSensor: string;
  airFiltration: string;
  printSpeed: string;
  layerHeight: string;
  dimensionsAndWeight: string;
  powerAndConnectivity: string;
  slicerAndNozzle: string;
}

export interface ProductRecord {
  id: string;
  slug: string;
  name: string;
  category: 'Industrial FDM / CoreXY' | 'Large-Format FDM' | 'Resin 3D Printing' | 'Laser Systems';
  releaseStatus: 'First Release' | 'Available' | 'Planned';
  tagline: string;
  description: string;
  heroMedia: {
    posterImage: string;
    detailImage?: string;
    videoWebm?: string;
    videoMp4?: string;
  };
  glbUrl?: string;
  specs: PrinterSpec;
  features: string[];
  materialCompatibility: string[];
  downloads: string[];
  quoteCta: {
    label: string;
    to: string;
  };
}

// Alias for backwards compatibility with existing imports
export type Printer = ProductRecord;
