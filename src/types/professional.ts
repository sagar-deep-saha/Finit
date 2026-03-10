// Extended types for professional CAD/CAM features
import type { Vector3 } from './index';
import type { Object3D } from 'three';

// Modeling Modes
export type ModelingMode = 'parametric' | 'subd' | 'direct' | 'surface' | 'mesh-to-cad';

// Parametric Constraint Types
export type ConstraintType = 
  | 'distance' 
  | 'angle' 
  | 'perpendicular' 
  | 'parallel' 
  | 'coincident' 
  | 'tangent' 
  | 'equality';

export interface ParametricConstraint {
  id: string;
  type: ConstraintType;
  targetObjectIds: string[];
  value?: number;
  name: string;
}

// Design Parameters for Generative Design
export interface DesignParameter {
  id: string;
  name: string;
  type: 'dimension' | 'material' | 'load' | 'constraint';
  minValue: number;
  maxValue: number;
  currentValue: number;
  unit: string;
}

export interface GenerativeDesignGoal {
  id: string;
  type: 'minimize-weight' | 'maximize-strength' | 'minimize-cost' | 'optimize-deflection';
  weight: number; // priority weight
  targetValue?: number;
}

export interface GenerativeDesignSolution {
  id: string;
  score: number; // 0-100 fitness score
  carbonFootprint: number; // kg CO2
  materialWaste: number; // percentage
  estimatedCost: number;
  designVariation: Object3DExtended;
  createdAt: Date;
}

// Simulation Results
export type SimulationType = 'stress' | 'thermal' | 'fluid' | 'impact' | 'vibration';

export interface SimulationResult {
  id: string;
  type: SimulationType;
  objectId: string;
  timeStep: number;
  maxValue: number;
  minValue: number;
  averageValue: number;
  heatmapData: {
    nodeId: string;
    value: number;
    position: Vector3;
  }[];
  maxStressLocation: Vector3;
  safetyFactor: number;
  analysisTime: number; // seconds
  timestamp: Date;
}

export interface MaterialLibrary {
  id: string;
  name: string;
  density: number; // kg/m³
  youngModulus: number; // GPa
  yieldStrength: number; // MPa
  thermalConductivity: number; // W/m·K
  cost: number; // $/kg
  carbonFootprint: number; // kg CO2/kg
  manufacturingMethods: ManufacturingMethod[];
}

export type ManufacturingMethod = 
  | 'cnc-3axis' 
  | 'cnc-5axis' 
  | 'turning' 
  | 'turn-mill' 
  | 'fdm-3dprinting' 
  | 'sla-3dprinting' 
  | 'metal-3dprinting' 
  | 'casting' 
  | 'injection-molding';

// CAM Toolpath
export interface CNCToolpath {
  id: string;
  objectId: string;
  manufacturingMethod: ManufacturingMethod;
  toolType: string;
  toolDiameter: number;
  feedRate: number; // mm/min
  spindleSpeed: number; // RPM
  depth: number;
  numberOfPasses: number;
  estimatedTime: number; // seconds
  coordinates: Vector3[];
}

export interface AdditiveBuildPreparation {
  id: string;
  objectId: string;
  orientation: Vector3; // Rotation for optimal printing
  supportStructure: {
    enabled: boolean;
    type: 'tree' | 'linear' | 'grid';
    density: number;
  };
  buildTime: number; // minutes
  materialWeight: number; // grams
  failureProbability: number; // percentage
  estimatedCost: number;
}

// Extended Object3D with CAD features
export interface Object3DExtended extends Object3D {
  // Parametric features
  parameters?: ParametricConstraint[];
  constraints?: ParametricConstraint[];
  history?: DesignHistory[];
  
  // Material properties
  material: MaterialProperties & {
    libraryMaterial?: MaterialLibrary;
    manufacturingMethod?: ManufacturingMethod;
  };
  
  // Mesh data
  vertices?: Vector3[];
  faces?: number[][]; // Face indices
  normals?: Vector3[];
  
  // CAD properties
  volume?: number; // cubic units
  mass?: number; // grams
  boundingBox?: {
    min: Vector3;
    max: Vector3;
  };
  
  // Simulation results
  simulationResults?: SimulationResult[];
  
  // CAM data
  toolpaths?: CNCToolpath[];
  additivePrepration?: AdditiveBuildPreparation;
}

export interface DesignHistory {
  id: string;
  timestamp: Date;
  operation: string;
  parametersChanged: Record<string, any>;
  resultingGeometry: Object3DExtended;
}

// Mesh Import/Export
export interface ImportedMesh {
  id: string;
  filename: string;
  format: 'stl' | '3mf' | 'obj' | 'step' | 'iges';
  uploadDate: Date;
  vertices: Vector3[];
  faces: number[][];
  scale: number;
  boundingBox: {
    min: Vector3;
    max: Vector3;
  };
  repairStatus: 'clean' | 'needs-repair' | 'repaired';
  issuesFound: MeshIssue[];
}

export interface MeshIssue {
  id: string;
  type: 'hole' | 'duplicate-vertex' | 'degenerate-face' | 'non-manifold' | 'self-intersection';
  severity: 'low' | 'medium' | 'high';
  description: string;
  locationIndices: number[];
  autoRepaired: boolean;
}

// Extended materials properties
export interface MaterialProperties {
  color: string;
  metalness: number;
  roughness: number;
  emissive: string;
  emissiveIntensity: number;
  opacity: number;
  transparent: boolean;
  
  // CAD Material Properties
  density?: number; // kg/m³
  youngModulus?: number; // GPa
  poissonRatio?: number;
  yieldStrength?: number; // MPa
  thermalConductivity?: number; // W/m·K
  specificHeat?: number; // J/kg·K
  thermalExpansion?: number; // /K
  cost?: number; // $/kg
  carbonFootprint?: number; // kg CO2/kg
}
