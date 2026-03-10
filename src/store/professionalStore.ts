import { create } from 'zustand';
import { useEditorStore } from './editorStore';
import type { 
  ModelingMode, 
  ParametricConstraint, 
  GenerativeDesignGoal, 
  GenerativeDesignSolution,
  SimulationResult,
  MaterialLibrary,
  ImportedMesh,
  CNCToolpath,
  AdditiveBuildPreparation
} from '../types/professional';

type SimulationType = 'stress' | 'thermal' | 'fluid' | 'impact' | 'vibration' | null;

interface ProfessionalStore {
  // Modeling
  modelingMode: ModelingMode;
  setModelingMode: (mode: ModelingMode) => void;

  // Parametric Features
  constraints: ParametricConstraint[];
  addConstraint: (constraint: ParametricConstraint) => void;
  removeConstraint: (id: string) => void;
  updateConstraint: (id: string, updates: Partial<ParametricConstraint>) => void;

  // Generative Design
  designGoals: GenerativeDesignGoal[];
  addDesignGoal: (goal: GenerativeDesignGoal) => void;
  removeDesignGoal: (id: string) => void;
  generativeSolutions: GenerativeDesignSolution[];
  addGenerativeSolution: (solution: GenerativeDesignSolution) => void;
  selectGenerativeSolution: (solutionId: string) => void;
  isGenerativeRunning: boolean;
  setGenerativeRunning: (running: boolean) => void;

  // Simulation
  simulationResults: SimulationResult[];
  addSimulationResult: (result: SimulationResult) => void;
  clearSimulationResults: (objectId: string) => void;
  currentSimulationType: SimulationType | null;
  setCurrentSimulationType: (type: SimulationType | null) => void;

  // Materials Library
  materialsLibrary: MaterialLibrary[];
  addMaterialToLibrary: (material: MaterialLibrary) => void;
  removeMaterialFromLibrary: (id: string) => void;

  // Mesh Import/Export
  importedMeshes: ImportedMesh[];
  addImportedMesh: (mesh: ImportedMesh) => void;
  removeImportedMesh: (id: string) => void;
  repairMesh: (meshId: string) => void;
  selectedMeshId: string | null;
  selectMesh: (id: string | null) => void;

  // CAM/Manufacturing
  toolpaths: CNCToolpath[];
  addToolpath: (toolpath: CNCToolpath) => void;
  removeToolpath: (id: string) => void;
  additivePreprations: AdditiveBuildPreparation[];
  addAdditivePrepration: (prep: AdditiveBuildPreparation) => void;

  // Export options
  exportFormat: 'stl' | '3mf' | 'obj' | 'step' | 'json';
  setExportFormat: (format: 'stl' | '3mf' | 'obj' | 'step' | 'json') => void;
}

export const useProfessionalStore = create<ProfessionalStore>((set) => ({
  modelingMode: 'parametric',
  setModelingMode: (mode: ModelingMode) => set({ modelingMode: mode }),

  constraints: [],
  addConstraint: (constraint: ParametricConstraint) => {
    set((state) => ({
      constraints: [...state.constraints, constraint],
    }));
  },
  removeConstraint: (id: string) => {
    set((state) => ({
      constraints: state.constraints.filter((c) => c.id !== id),
    }));
  },
  updateConstraint: (id: string, updates: Partial<ParametricConstraint>) => {
    set((state) => ({
      constraints: state.constraints.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      ),
    }));
  },

  designGoals: [],
  addDesignGoal: (goal: GenerativeDesignGoal) => {
    set((state) => ({
      designGoals: [...state.designGoals, goal],
    }));
  },
  removeDesignGoal: (id: string) => {
    set((state) => ({
      designGoals: state.designGoals.filter((g) => g.id !== id),
    }));
  },
  generativeSolutions: [],
  addGenerativeSolution: (solution: GenerativeDesignSolution) => {
    set((state) => ({
      generativeSolutions: [...state.generativeSolutions, solution],
    }));
  },
  selectGenerativeSolution: (solutionId: string) => {
    // Implementation would update the current object with the selected solution
    console.log('Selected generative solution:', solutionId);
  },
  isGenerativeRunning: false,
  setGenerativeRunning: (running: boolean) => {
    set({ isGenerativeRunning: running });
  },

  simulationResults: [],
  addSimulationResult: (result: SimulationResult) => {
    set((state) => ({
      simulationResults: [...state.simulationResults, result],
    }));
  },
  clearSimulationResults: (objectId: string) => {
    set((state) => ({
      simulationResults: state.simulationResults.filter((r) => r.objectId !== objectId),
    }));
  },
  currentSimulationType: null,
  setCurrentSimulationType: (type) => {
    set({ currentSimulationType: type });
  },

  materialsLibrary: [
    {
      id: 'aluminum-6061',
      name: 'Aluminum 6061-T6',
      density: 2700,
      youngModulus: 69,
      yieldStrength: 275,
      thermalConductivity: 167,
      cost: 2.5,
      carbonFootprint: 12.6,
      manufacturingMethods: ['cnc-3axis', 'cnc-5axis', 'casting'],
    },
    {
      id: 'steel-304',
      name: 'Stainless Steel 304',
      density: 8000,
      youngModulus: 193,
      yieldStrength: 215,
      thermalConductivity: 16.3,
      cost: 5.0,
      carbonFootprint: 6.9,
      manufacturingMethods: ['cnc-3axis', 'cnc-5axis', 'turning'],
    },
    {
      id: 'titanium-ti6al4v',
      name: 'Titanium Ti-6Al-4V',
      density: 4510,
      youngModulus: 113,
      yieldStrength: 880,
      thermalConductivity: 7.4,
      cost: 15.0,
      carbonFootprint: 13.0,
      manufacturingMethods: ['cnc-5axis', 'metal-3dprinting'],
    },
    {
      id: 'pla-plastic',
      name: 'PLA Plastic',
      density: 1250,
      youngModulus: 2.7,
      yieldStrength: 50,
      thermalConductivity: 0.16,
      cost: 0.2,
      carbonFootprint: 1.2,
      manufacturingMethods: ['fdm-3dprinting', 'injection-molding'],
    },
    {
      id: 'nylon-6',
      name: 'Nylon 6',
      density: 1140,
      youngModulus: 2.5,
      yieldStrength: 65,
      thermalConductivity: 0.24,
      cost: 0.3,
      carbonFootprint: 5.0,
      manufacturingMethods: ['fdm-3dprinting', 'injection-molding'],
    },
  ],
  addMaterialToLibrary: (material: MaterialLibrary) => {
    set((state) => ({
      materialsLibrary: [...state.materialsLibrary, material],
    }));
  },
  removeMaterialFromLibrary: (id: string) => {
    set((state) => ({
      materialsLibrary: state.materialsLibrary.filter((m) => m.id !== id),
    }));
  },

  importedMeshes: [],
  addImportedMesh: (mesh: ImportedMesh) => {
    set((state) => ({
      importedMeshes: [...state.importedMeshes, mesh],
    }));
  },
  removeImportedMesh: (id: string) => {
    set((state) => ({
      importedMeshes: state.importedMeshes.filter((m) => m.id !== id),
    }));
  },
  repairMesh: (meshId: string) => {
    set((state) => ({
      importedMeshes: state.importedMeshes.map((m) =>
        m.id === meshId ? { ...m, repairStatus: 'repaired' as const, issuesFound: [] } : m
      ),
    }));
  },
  selectedMeshId: null,
  selectMesh: (id: string | null) => {
    set({ selectedMeshId: id });
    useEditorStore.getState().selectObject(null);
    useEditorStore.getState().selectLight(null);
  },

  toolpaths: [],
  addToolpath: (toolpath: CNCToolpath) => {
    set((state) => ({
      toolpaths: [...state.toolpaths, toolpath],
    }));
  },
  removeToolpath: (id: string) => {
    set((state) => ({
      toolpaths: state.toolpaths.filter((t) => t.id !== id),
    }));
  },
  additivePreprations: [],
  addAdditivePrepration: (prep: AdditiveBuildPreparation) => {
    set((state) => ({
      additivePreprations: [...state.additivePreprations, prep],
    }));
  },

  exportFormat: 'json',
  setExportFormat: (format: 'stl' | '3mf' | 'obj' | 'step' | 'json') => {
    set({ exportFormat: format });
  },
}));
