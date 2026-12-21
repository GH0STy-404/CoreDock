import { Material } from '../types/material';

export const MATERIALS_DATA: Material[] = [
  {
    id: 'pla',
    name: 'PLA (Polylactic Acid)',
    category: 'Standard',
    validationStatus: 'Validated Profile',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '190 – 220 °C',
    bedTemp: '50 – 60 °C',
    chamberNote: 'Standard enclosure (doors open or vented as needed)',
    nozzleRequirement: 'Standard brass or hardened nozzle',
    applications: ['Visual prototyping', 'Concept models', 'Educational labs', 'Fit-check fixtures'],
    description:
      'Accessible bio-polymer for rapid concept verification and dimensional fit checks within APEX 300 thermal limits.'
  },
  {
    id: 'petg',
    name: 'PETG (Glycol-Modified PET)',
    category: 'Standard',
    validationStatus: 'Validated Profile',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '230 – 250 °C',
    bedTemp: '70 – 85 °C',
    chamberNote: 'Enclosed chamber supported',
    nozzleRequirement: 'Standard or hardened nozzle',
    applications: ['Functional brackets', 'Protective covers', 'Workshop organizers', 'Low-stress enclosures'],
    description:
      'Balanced toughness and chemical resistance for everyday functional shop parts and enclosed prototyping.'
  },
  {
    id: 'tpu',
    name: 'TPU (Thermoplastic Polyurethane)',
    category: 'Standard',
    validationStatus: 'Planned Testing',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '215 – 235 °C',
    bedTemp: '40 – 60 °C',
    chamberNote: 'Direct-drive extrusion path',
    nozzleRequirement: 'Standard or hardened nozzle',
    applications: ['Robotic gripper pads', 'Vibration dampeners', 'Gaskets and seals', 'Cable strain relief'],
    description:
      'Flexible elastomer suited for direct-drive extrusion on APEX 300 for soft-touch tooling and impact-absorbing parts.'
  },
  {
    id: 'abs',
    name: 'ABS (Acrylonitrile Butadiene Styrene)',
    category: 'Engineering',
    validationStatus: 'Planned Testing',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '240 – 260 °C',
    bedTemp: '90 – 100 °C',
    chamberNote: 'Fully enclosed body + HEPA filtration',
    nozzleRequirement: 'Standard or hardened nozzle',
    applications: ['Engineering enclosures', 'Jigs & fixtures', 'Functional prototypes', 'Small-batch housings'],
    description:
      'Durable engineering thermoplastic. Target grades selected to operate within APEX 300’s 100°C heated bed and enclosed chamber.'
  },
  {
    id: 'asa',
    name: 'ASA (Acrylonitrile Styrene Acrylate)',
    category: 'Engineering',
    validationStatus: 'Planned Testing',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '245 – 265 °C',
    bedTemp: '90 – 100 °C',
    chamberNote: 'Fully enclosed body + HEPA filtration',
    nozzleRequirement: 'Standard or hardened nozzle',
    applications: ['Outdoor enclosures', 'UV-exposed brackets', 'Field-test fixtures', 'Industrial housings'],
    description:
      'Weather- and UV-resistant engineering polymer compatible with APEX 300’s 300°C hotend and 100°C heated bed.'
  },
  {
    id: 'nylon-pa',
    name: 'Nylon (PA — Polyamide)',
    category: 'Engineering',
    validationStatus: 'Planned Testing',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '260 – 285 °C',
    bedTemp: '80 – 100 °C',
    chamberNote: 'Enclosed chamber; dry filament storage required',
    nozzleRequirement: 'Hardened / abrasion-resistant nozzle recommended',
    applications: ['Wear-resistant gears', 'Sliding guides', 'Robotics linkages', 'Functional mechanical parts'],
    description:
      'Tough, low-friction polyamide grades formulated to print within APEX 300’s 300°C nozzle and 100°C bed limits.'
  },
  {
    id: 'pa-cf',
    name: 'PA-CF (Carbon-Fibre Nylon)',
    category: 'Composite',
    validationStatus: 'Planned Testing',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '270 – 295 °C',
    bedTemp: '80 – 100 °C',
    chamberNote: 'Enclosed chamber + HEPA filtration',
    nozzleRequirement: 'Abrasion-resistant hardened nozzle required',
    applications: ['Rigid jigs & fixtures', 'Robotics end-effectors', 'Structural brackets', 'Tooling plates'],
    description:
      'Carbon-fibre reinforced polyamide for high stiffness-to-weight parts. Requires an abrasion-resistant nozzle and dry filament handling.'
  },
  {
    id: 'pa-gf',
    name: 'PA-GF (Glass-Fibre Nylon)',
    category: 'Composite',
    validationStatus: 'Planned Testing',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '270 – 295 °C',
    bedTemp: '80 – 100 °C',
    chamberNote: 'Enclosed chamber + HEPA filtration',
    nozzleRequirement: 'Abrasion-resistant hardened nozzle required',
    applications: ['Insulating brackets', 'Impact-resistant fixtures', 'Automation mounts', 'Industrial tooling'],
    description:
      'Glass-fibre reinforced polyamide offering dimensional stability and toughness. Requires an abrasion-resistant nozzle.'
  },
  {
    id: 'pc',
    name: 'PC (Selected Compatible Polycarbonate Grades)',
    category: 'Engineering',
    validationStatus: 'Planned Testing',
    compatibleMachines: ['APEX 300'],
    nozzleTemp: '270 – 295 °C',
    bedTemp: '95 – 100 °C',
    chamberNote: 'Fully enclosed metal body; selected low-warp PC blends',
    nozzleRequirement: 'All-metal hotend (300°C max)',
    applications: ['High-toughness covers', 'Engineering fixtures', 'Electrical housings', 'Functional test parts'],
    description:
      'Selected polycarbonate grades formulated for enclosed 100°C-bed printers, operating within APEX 300’s 300°C hotend limit.'
  }
];
