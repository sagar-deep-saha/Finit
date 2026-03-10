// 3D Object types
export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Color {
  r: number;
  g: number;
  b: number;
}

export type ObjectType = 'cube' | 'sphere' | 'cylinder' | 'cone' | 'torus' | 'tetrahedron' | 'icosahedron';

export interface Object3D {
  id: string;
  type: ObjectType;
  position: Vector3;
  rotation: Vector3;
  scale: Vector3;
  material: MaterialProperties;
  name: string;
  visible: boolean;
}

export interface MaterialProperties {
  color: string;
  metalness: number;
  roughness: number;
  emissive: string;
  emissiveIntensity: number;
  opacity: number;
  transparent: boolean;
}

export interface Light {
  id: string;
  type: 'directional' | 'point' | 'spot' | 'ambient';
  position: Vector3;
  intensity: number;
  color: string;
  castShadow: boolean;
  visible: boolean;
  name: string;
}

export interface SceneState {
  objects: Object3D[];
  lights: Light[];
  selectedObjectId: string | null;
  selectedLightId: string | null;
  backgroundColor: string;
}
