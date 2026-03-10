import React, { useRef } from 'react';
import { OrbitControls, PivotControls } from '@react-three/drei';
import * as THREE from 'three';
import { useEditorStore } from '../store/editorStore';
import { useProfessionalStore } from '../store/professionalStore';

interface SelectableObjectProps {
  objectId: string;
}

export const SelectableObject: React.FC<SelectableObjectProps> = ({ objectId }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const object = useEditorStore((state) =>
    state.objects.find((obj) => obj.id === objectId)
  );
  const selectedObjectId = useEditorStore((state) => state.selectedObjectId);
  const selectObject = useEditorStore((state) => state.selectObject);

  if (!object) return null;

  const getGeometry = () => {
    switch (object.type) {
      case 'cube':
        return <boxGeometry args={[1, 1, 1]} />;
      case 'sphere':
        return <sphereGeometry args={[0.6, 32, 32]} />;
      case 'cylinder':
        return <cylinderGeometry args={[0.5, 0.5, 1, 32]} />;
      case 'cone':
        return <coneGeometry args={[0.6, 1, 32]} />;
      case 'torus':
        return <torusGeometry args={[0.5, 0.2, 16, 100]} />;
      case 'tetrahedron':
        return <tetrahedronGeometry args={[0.7]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[0.7]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  const handleClick = (e: React.PointerEvent<HTMLDivElement>) => {
    const event = e.nativeEvent as PointerEvent;
    if (event.stopPropagation) {
      event.stopPropagation();
    }
    selectObject(objectId);
  };

  const isSelected = selectedObjectId === objectId;

  return (
    <PivotControls
      anchor={[0, 0, 0]}
      depthTest={false}
      lineWidth={isSelected ? 3 : 1}
      axisColors={['#ff0055', '#00ff00', '#0055ff']}
      scale={1.5}
      {...(isSelected && {})}
    >
      <mesh
        ref={meshRef}
        position={[object.position.x, object.position.y, object.position.z]}
        rotation={[object.rotation.x, object.rotation.y, object.rotation.z]}
        scale={[object.scale.x, object.scale.y, object.scale.z]}
        onClick={handleClick}
        castShadow
        receiveShadow
      >
        {getGeometry()}
        <meshPhysicalMaterial
          color={object.material.color}
          metalness={object.material.metalness}
          roughness={object.material.roughness}
          emissive={object.material.emissive}
          emissiveIntensity={object.material.emissiveIntensity}
          opacity={object.material.opacity}
          transparent={object.material.transparent}
          side={THREE.DoubleSide}
        />
      </mesh>
    </PivotControls>
  );
};

interface LightComponentProps {
  lightId: string;
}

const ImportedMeshComponent: React.FC<{ meshId: string }> = ({ meshId }) => {
  const mesh = useProfessionalStore((state) =>
    state.importedMeshes.find((m) => m.id === meshId)
  );
  const { selectedMeshId, selectMesh } = useProfessionalStore();
  const meshRef = useRef<THREE.Mesh>(null!);

  if (!mesh || !mesh.vertices || mesh.vertices.length === 0) return null;

  const geometry = React.useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const vertices = new Float32Array(mesh.vertices.flatMap(v => [v.x, v.y, v.z]));
    geom.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    if (mesh.faces && mesh.faces.length > 0) {
      const indices = new Uint32Array(mesh.faces.flat());
      geom.setIndex(new THREE.BufferAttribute(indices, 1));
    }
    geom.computeVertexNormals();
    geom.center();
    return geom;
  }, [mesh.vertices, mesh.faces]);
  
  const handleClick = (e: React.PointerEvent<HTMLDivElement>) => {
    const event = e.nativeEvent as PointerEvent;
    if (event.stopPropagation) {
      event.stopPropagation();
    }
    selectMesh(meshId);
  };
  
  const isSelected = selectedMeshId === meshId;

  return (
    <PivotControls
      anchor={[0, 0, 0]}
      depthTest={false}
      lineWidth={isSelected ? 3 : 1}
      axisColors={['#ff0055', '#00ff00', '#0055ff']}
      scale={1.5}
      visible={isSelected}
    >
      <mesh
        ref={meshRef}
        position={[0, -1.5, 0]}
        onClick={handleClick}
        castShadow
        receiveShadow
        geometry={geometry}
      >
        <meshPhysicalMaterial
          color="#888888"
          metalness={0.5}
          roughness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    </PivotControls>
  );
};

export const LightComponent: React.FC<LightComponentProps> = ({ lightId }) => {
  const light = useEditorStore((state) =>
    state.lights.find((l) => l.id === lightId)
  );

  if (!light || !light.visible) return null;

  switch (light.type) {
    case 'directional':
      return (
        <directionalLight
          position={[light.position.x, light.position.y, light.position.z]}
          intensity={light.intensity}
          color={light.color}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={50}
          shadow-camera-left={-30}
          shadow-camera-right={30}
          shadow-camera-top={30}
          shadow-camera-bottom={-30}
        />
      );
    case 'point':
      return (
        <pointLight
          position={[light.position.x, light.position.y, light.position.z]}
          intensity={light.intensity}
          color={light.color}
          castShadow
          distance={100}
          decay={1}
        />
      );
    case 'spot':
      return (
        <spotLight
          position={[light.position.x, light.position.y, light.position.z]}
          intensity={light.intensity}
          color={light.color}
          angle={0.6}
          penumbra={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
      );
    case 'ambient':
      return (
        <ambientLight intensity={light.intensity} color={light.color} />
      );
    default:
      return null;
  }
};

export const Scene: React.FC = () => {
  const objects = useEditorStore((state) => state.objects);
  const lights = useEditorStore((state) => state.lights);
  const backgroundColor = useEditorStore((state) => state.backgroundColor);
  const importedMeshes = useProfessionalStore((state) => state.importedMeshes);

  return (
    <>
      <color attach="background" args={[backgroundColor]} />
      <fog attach="fog" args={[backgroundColor, 10, 100]} />

      {/* Lights */}
      {lights.map((light) => (
        <LightComponent key={light.id} lightId={light.id} />
      ))}

      {/* Objects */}
      {objects.map((obj) => (
        <SelectableObject key={obj.id} objectId={obj.id} />
      ))}

      {/* Imported Meshes */}
      {importedMeshes.map((mesh) => (
        <ImportedMeshComponent key={mesh.id} meshId={mesh.id} />
      ))}

      {/* Ground plane */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Grid */}
      <gridHelper args={[100, 100]} position={[0, -1.99, 0]} />

      {/* Orbit controls */}
      <OrbitControls
        makeDefault
        minDistance={2}
        maxDistance={100}
        autoRotate={false}
      />
    </>
  );
};
