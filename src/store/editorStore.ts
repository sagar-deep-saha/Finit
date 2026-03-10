import { create } from 'zustand';
import { useProfessionalStore } from './professionalStore';
import type { Object3D, Light, MaterialProperties, ObjectType } from '../types';

interface EditorStore {
  // Scene state
  objects: Object3D[];
  lights: Light[];
  selectedObjectId: string | null;
  selectedLightId: string | null;
  backgroundColor: string;

  // Object operations
  addObject: (type: ObjectType) => void;
  removeObject: (id: string) => void;
  updateObject: (id: string, updates: Partial<Object3D>) => void;
  selectObject: (id: string | null) => void;
  duplicateObject: (id: string) => void;

  // Light operations
  addLight: (type: 'directional' | 'point' | 'spot' | 'ambient') => void;
  removeLight: (id: string) => void;
  updateLight: (id: string, updates: Partial<Light>) => void;
  selectLight: (id: string | null) => void;

  // Scene operations
  setBackgroundColor: (color: string) => void;
  clearScene: () => void;

  // Export
  exportScene: () => string;
  importScene: (data: string) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

const defaultMaterial: MaterialProperties = {
  color: '#ff6b6b',
  metalness: 0.5,
  roughness: 0.5,
  emissive: '#000000',
  emissiveIntensity: 0,
  opacity: 1,
  transparent: false,
};

export const useEditorStore = create<EditorStore>((set, get) => ({
  objects: [],
  lights: [
    {
      id: generateId(),
      type: 'directional',
      position: { x: 5, y: 5, z: 5 },
      intensity: 1,
      color: '#ffffff',
      castShadow: true,
      visible: true,
      name: 'Main Light',
    },
    {
      id: generateId(),
      type: 'ambient',
      position: { x: 0, y: 0, z: 0 },
      intensity: 0.4,
      color: '#ffffff',
      castShadow: false,
      visible: true,
      name: 'Ambient Light',
    },
  ],
  selectedObjectId: null,
  selectedLightId: null,
  backgroundColor: '#1a1a1a',

  addObject: (type: ObjectType) => {
    const newObject: Object3D = {
      id: generateId(),
      type,
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
      scale: { x: 1, y: 1, z: 1 },
      material: { ...defaultMaterial },
      name: `${type.charAt(0).toUpperCase() + type.slice(1)}`,
      visible: true,
    };
    set((state) => ({
      objects: [...state.objects, newObject],
      selectedObjectId: newObject.id,
    }));
  },

  removeObject: (id: string) => {
    set((state) => ({
      objects: state.objects.filter((obj) => obj.id !== id),
      selectedObjectId: state.selectedObjectId === id ? null : state.selectedObjectId,
    }));
  },

  updateObject: (id: string, updates: Partial<Object3D>) => {
    set((state) => ({
      objects: state.objects.map((obj) =>
        obj.id === id ? { ...obj, ...updates } : obj
      ),
    }));
  },

  selectObject: (id: string | null) => {
    set({ selectedObjectId: id, selectedLightId: null });
    if (id) {
      useProfessionalStore.getState().selectMesh(null);
    }
  },

  duplicateObject: (id: string) => {
    const state = get();
    const original = state.objects.find((obj) => obj.id === id);
    if (!original) return;

    const duplicated: Object3D = {
      ...original,
      id: generateId(),
      position: {
        x: original.position.x + 2,
        y: original.position.y,
        z: original.position.z,
      },
    };

    set((state) => ({
      objects: [...state.objects, duplicated],
      selectedObjectId: duplicated.id,
    }));
  },

  addLight: (type: 'directional' | 'point' | 'spot' | 'ambient') => {
    const newLight: Light = {
      id: generateId(),
      type,
      position: { x: 5, y: 5, z: 5 },
      intensity: 1,
      color: '#ffffff',
      castShadow: type !== 'ambient',
      visible: true,
      name: `${type.charAt(0).toUpperCase() + type.slice(1)} Light`,
    };
    set((state) => ({
      lights: [...state.lights, newLight],
      selectedLightId: newLight.id,
    }));
  },

  removeLight: (id: string) => {
    set((state) => ({
      lights: state.lights.filter((light) => light.id !== id),
      selectedLightId: state.selectedLightId === id ? null : state.selectedLightId,
    }));
  },

  updateLight: (id: string, updates: Partial<Light>) => {
    set((state) => ({
      lights: state.lights.map((light) =>
        light.id === id ? { ...light, ...updates } : light
      ),
    }));
  },

  selectLight: (id: string | null) => {
    set({ selectedLightId: id, selectedObjectId: null });
  },

  setBackgroundColor: (color: string) => {
    set({ backgroundColor: color });
  },

  clearScene: () => {
    set({
      objects: [],
      selectedObjectId: null,
      selectedLightId: null,
    });
  },

  exportScene: () => {
    const state = get();
    return JSON.stringify({
      objects: state.objects,
      lights: state.lights,
      backgroundColor: state.backgroundColor,
    }, null, 2);
  },

  importScene: (data: string) => {
    try {
      const parsed = JSON.parse(data);
      set({
        objects: parsed.objects || [],
        lights: parsed.lights || [],
        backgroundColor: parsed.backgroundColor || '#1a1a1a',
      });
    } catch (error) {
      console.error('Failed to import scene:', error);
    }
  },
}));
