
export enum UserMode {
  KID = 'KID',
  STUDENT = 'STUDENT',
  ENGINEER = 'ENGINEER'
}

export type AppView = 'EXPLORER' | 'TIMELINE' | 'MARKET';
export type SubView = '3D' | 'SECTIONAL' | 'SANKEY';

export type Material = 'Steel' | 'Aluminum' | 'CFRP' | 'Magnesium' | 'Copper' | 'Cast Iron' | 'Plastic';
export type ManufacturingProcess = 'Casting' | 'Forging' | 'Stamping' | 'Injection Molding' | '3D Printing' | 'Machining';

export interface TechnicalSpecs {
  material: Material;
  weight_kg: number;
  manufacturing: ManufacturingProcess;
  failure_modes: string[];
  efficiency?: number;
}

export interface EvolutionMilestone {
  year: number;
  title: string;
  description: string;
  impact: string;
  category: 'POWERTRAIN' | 'SAFETY' | 'ELECTRONICS' | 'AERO';
}

export interface ComponentNode {
  id: string;
  name: string;
  level: 'SYSTEM' | 'SUBSYSTEM' | 'ASSEMBLY' | 'SUB-ASSEMBLY' | 'PART' | 'FASTENER';
  description: string;
  children?: ComponentNode[];
  specs?: TechnicalSpecs;
  visualizationType?: 'animation' | 'diagram' | 'cutaway';
  evolutionData?: EvolutionMilestone[];
}

export interface SimulationParams {
  weight: number;
  efficiency: number;
  material: Material;
}
