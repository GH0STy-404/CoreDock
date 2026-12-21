import { Application } from '../types/application';

export const APPLICATIONS_DATA: Application[] = [
  {
    id: 'jigs-and-fixtures',
    title: 'Assembly Jigs & Inspection Fixtures',
    category: 'Jigs & Fixtures',
    description:
      'Custom alignment jigs, drilling templates, and go/no-go inspection gauges built directly from CAD for workshop assembly stations.',
    sampleSpecs: {
      machine: 'APEX 300',
      material: 'ABS / PA-CF (target grades)',
      printDuration: 'Pending sample log',
      layerHeight: 'Pending sample log',
      weight: 'Pending sample log',
      dimensions: 'Up to 300 × 300 × 350 mm',
      isVerifiedSample: false
    },
    useCaseFocus: 'Repeatable part positioning and operator-ready workshop tooling.',
    engineeringNotes:
      'APEX 300’s welded metal frame, linear rails, and 300 × 300 × 350 mm build envelope accommodate full-scale assembly fixtures without splitting.'
  },
  {
    id: 'product-development',
    title: 'Engineering & Product Development Prototypes',
    category: 'Product Development',
    description:
      'Iterative form, fit, and functional validation parts for mechanical engineering teams moving from CAD to physical testing.',
    sampleSpecs: {
      machine: 'APEX 300',
      material: 'PLA / PETG / ASA',
      printDuration: 'Pending sample log',
      layerHeight: 'Pending sample log',
      weight: 'Pending sample log',
      dimensions: 'Up to 300 × 300 × 350 mm',
      isVerifiedSample: false
    },
    useCaseFocus: 'Rapid design verification, enclosure fit checks, and ergonomic evaluation.',
    engineeringNotes:
      'Automatic bed leveling and enclosed metal body support repeatable overnight prototyping runs in engineering labs.'
  },
  {
    id: 'functional-parts',
    title: 'End-Use Functional Mechanical Parts',
    category: 'Functional Parts',
    description:
      'Brackets, housings, sensor mounts, and replacement mechanical components produced in engineering thermoplastics.',
    sampleSpecs: {
      machine: 'APEX 300',
      material: 'PETG / Nylon (PA) / PA-GF',
      printDuration: 'Pending sample log',
      layerHeight: 'Pending sample log',
      weight: 'Pending sample log',
      dimensions: 'Up to 300 × 300 × 350 mm',
      isVerifiedSample: false
    },
    useCaseFocus: 'On-demand brackets, covers, and durable mechanical hardware.',
    engineeringNotes:
      '300°C all-metal hotend and 100°C heated bed allow testing across standard and engineering polymers with an abrasion-resistant nozzle for composites.'
  },
  {
    id: 'robotics-automation',
    title: 'Robotics & Automation Tooling',
    category: 'Robotics & Automation',
    description:
      'Custom end-of-arm tooling (EOAT), gripper fingers, cable routing brackets, and lightweight actuator mounts.',
    sampleSpecs: {
      machine: 'APEX 300',
      material: 'TPU / PA-CF',
      printDuration: 'Pending sample log',
      layerHeight: 'Pending sample log',
      weight: 'Pending sample log',
      dimensions: 'Up to 300 × 300 × 350 mm',
      isVerifiedSample: false
    },
    useCaseFocus: 'Lightweight automation mounts and compliant gripper interfaces.',
    engineeringNotes:
      'Single direct-drive extrusion handles flexible TPU alongside rigid engineering polymers for custom robotic end-effectors.'
  },
  {
    id: 'educational-labs',
    title: 'University & Technical Training Labs',
    category: 'Educational Labs',
    description:
      'Hands-on additive manufacturing platforms for engineering departments, R&D centres, and vocational prototyping labs.',
    sampleSpecs: {
      machine: 'APEX 300',
      material: 'PLA / PETG / ABS',
      printDuration: 'Pending sample log',
      layerHeight: 'Pending sample log',
      weight: 'Pending sample log',
      dimensions: 'Up to 300 × 300 × 350 mm',
      isVerifiedSample: false
    },
    useCaseFocus: 'Safe enclosed operation with integrated HEPA filtration and chamber lighting.',
    engineeringNotes:
      'Enclosed metal chassis, filament runout sensor, and internal chamber lighting provide clear visibility and reliable student lab operation.'
  },
  {
    id: 'small-batch-manufacturing',
    title: 'Small-Batch Manufacturing Runs',
    category: 'Small-Batch Manufacturing',
    description:
      'Low-volume production of custom enclosures, pilot-run parts, and bridge manufacturing before hard tooling.',
    sampleSpecs: {
      machine: 'APEX 300',
      material: 'PETG / ASA / ABS',
      printDuration: 'Pending sample log',
      layerHeight: 'Pending sample log',
      weight: 'Pending sample log',
      dimensions: 'Up to 300 × 300 × 350 mm',
      isVerifiedSample: false
    },
    useCaseFocus: 'Pilot-batch enclosures and bridge production without mold lead times.',
    engineeringNotes:
      'Ball screw Z-axis and CoreXY linear rails provide consistent layer stacking across multi-part batch builds.'
  }
];
