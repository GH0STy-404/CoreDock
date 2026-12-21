export interface Material {
  id: string;
  name: string;
  category: 'Standard' | 'Engineering' | 'Composite';
  validationStatus: 'Planned Testing' | 'Validated Profile';
  compatibleMachines: string[];
  nozzleTemp: string;
  bedTemp: string;
  chamberNote: string;
  nozzleRequirement: string;
  applications: string[];
  description: string;
}
