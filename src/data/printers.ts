import { ProductRecord } from '../types/printer';
import printer1Img from '../../3d1.jpeg';
import printer2Img from '../../3d2.jpeg';

export const PRODUCTS_DATA: ProductRecord[] = [
  {
    id: 'apex-300',
    slug: 'apex-300',
    name: 'APEX 300',
    category: 'Industrial FDM / CoreXY',
    releaseStatus: 'First Release',
    tagline: 'Industrial CoreXY 3D Printer',
    description:
      'APEX 300 is CoreDock Lab’s first industrial CoreXY 3D printer, built around a welded metal frame, enclosed metal body, linear guide rails, ball screw Z-axis, and a 300°C single direct-drive extruder for engineering and production workflows.',
    heroMedia: {
      posterImage: printer1Img,
      detailImage: printer2Img
    },
    glbUrl: '/models/apex-300.glb',
    features: [
      'Welded metal frame and fully enclosed metal body',
      'CoreXY motion architecture with linear guide rails',
      'Ball screw Z-axis for stable vertical positioning',
      'Single direct-drive extruder with 300°C all-metal hotend',
      '100°C max heated bed with automatic bed leveling',
      'Filament runout sensor and internal chamber lighting',
      'Integrated HEPA air filtration'
    ],
    materialCompatibility: [
      'PLA',
      'PETG',
      'ABS',
      'ASA',
      'TPU',
      'Nylon (PA)',
      'PA-CF (Carbon-Fibre Nylon)',
      'PA-GF (Glass-Fibre Nylon)',
      'PC (Selected compatible grades with enclosure)'
    ],
    downloads: [],
    specs: {
      technology: 'FDM / FFF',
      motionSystem: 'CoreXY with linear guide rails',
      frameAndBody: 'Welded metal frame; metal body',
      zAxisAndExtrusion: 'Ball screw Z-axis; single direct-drive extruder',
      buildVolume: '300 × 300 × 350 mm (X × Y × Z)',
      maxNozzleTemp: '300°C max (air-cooled all-metal hotend)',
      maxBedTemp: '100°C max',
      enclosure: 'Fully enclosed metal body; internal chamber lighting',
      bedLeveling: 'Automatic bed leveling',
      filamentSensor: 'Filament runout sensor',
      airFiltration: 'Integrated HEPA filter (rating pending confirmation)',
      printSpeed: 'Pending final verification',
      layerHeight: 'Pending final verification',
      dimensionsAndWeight: 'Pending final measurement',
      powerAndConnectivity: 'Pending controller & power confirmation',
      slicerAndNozzle: 'Pending standard configuration confirmation'
    },
    quoteCta: {
      label: 'Request a Quote for APEX 300',
      to: '/contact?product=apex-300&type=purchase'
    }
  }
];

export const PRINTERS_DATA = PRODUCTS_DATA;
