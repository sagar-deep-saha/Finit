import React, { useRef } from 'react';
import { useProfessionalStore } from '../../store/professionalStore';
import './MeshImportExport.css';

interface MeshImportExportProps {
  onMeshImported?: (meshId: string) => void;
}

// Simple STL parser for ASCII and binary formats
const parseSTL = (buffer: ArrayBuffer): { vertices: number[][]; faces: number[][] } => {
  const view = new DataView(buffer);
  const isASCII = isASCIISTL(buffer);

  if (isASCII) {
    return parseASCIISTL(new TextDecoder().decode(buffer));
  } else {
    return parseBinarySTL(view);
  }
};

const isASCIISTL = (buffer: ArrayBuffer): boolean => {
  const view = new Uint8Array(buffer);
  const header = new TextDecoder().decode(view.slice(0, 5));
  return header === 'solid';
};

const parseBinarySTL = (view: DataView): { vertices: number[][]; faces: number[][] } => {
  const faces: number[][] = [];
  const vertices: number[][] = [];
  const vertexMap = new Map<string, number>();

  let offset = 80; // Skip header
  const triangles = view.getUint32(offset, true);
  offset += 4;

  for (let i = 0; i < triangles; i++) {
    // Skip normal (3 floats)
    offset += 12;

    const v1 = [view.getFloat32(offset, true), view.getFloat32(offset + 4, true), view.getFloat32(offset + 8, true)];
    offset += 12;
    const v2 = [view.getFloat32(offset, true), view.getFloat32(offset + 4, true), view.getFloat32(offset + 8, true)];
    offset += 12;
    const v3 = [view.getFloat32(offset, true), view.getFloat32(offset + 4, true), view.getFloat32(offset + 8, true)];
    offset += 12;

    // Skip attribute byte count
    offset += 2;

    // Add vertices and create face indices
    const indices: number[] = [];
    for (const v of [v1, v2, v3]) {
      const key = v.join(',');
      if (!vertexMap.has(key)) {
        vertexMap.set(key, vertices.length);
        vertices.push(v);
      }
      indices.push(vertexMap.get(key)!);
    }
    faces.push(indices);
  }

  return { vertices, faces };
};

const parseASCIISTL = (text: string): { vertices: number[][]; faces: number[][] } => {
  const vertices: number[][] = [];
  const faces: number[][] = [];
  const vertexMap = new Map<string, number>();

  const vertexPattern = /vertex\s+([\d.eE+-]+)\s+([\d.eE+-]+)\s+([\d.eE+-]+)/g;
  const facets = text.split('facet');

  for (let i = 1; i < facets.length; i++) {
    const faceVertices: number[] = [];
    let match;

    while ((match = vertexPattern.exec(facets[i])) !== null) {
      const v = [parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3])];
      const key = v.join(',');

      if (!vertexMap.has(key)) {
        vertexMap.set(key, vertices.length);
        vertices.push(v);
      }
      faceVertices.push(vertexMap.get(key)!);
    }

    if (faceVertices.length === 3) {
      faces.push(faceVertices);
    }
  }

  return { vertices, faces };
};

export const MeshImportExport: React.FC<MeshImportExportProps> = ({ onMeshImported }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importedMeshes = useProfessionalStore((state) => state.importedMeshes);
  const addImportedMesh = useProfessionalStore((state) => state.addImportedMesh);
  const removeImportedMesh = useProfessionalStore((state) => state.removeImportedMesh);
  const repairMesh = useProfessionalStore((state) => state.repairMesh);
  const exportFormat = useProfessionalStore((state) => state.exportFormat);
  const setExportFormat = useProfessionalStore((state) => state.setExportFormat);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const format = file.name.split('.').pop()?.toLowerCase() as 'stl' | '3mf' | 'obj' | 'step' | 'iges' | undefined;
    if (!['stl', '3mf', 'obj', 'step', 'iges'].includes(format || '')) {
      alert('Unsupported file format. Use STL, 3MF, OBJ, STEP, or IGES.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const buffer = event.target?.result as ArrayBuffer;
        let vertices: number[][] = [];
        let faces: number[][] = [];

        // Parse based on file format
        if (format === 'stl') {
          const parsed = parseSTL(buffer);
          vertices = parsed.vertices;
          faces = parsed.faces;
        } else {
          // For other formats, create a simple placeholder
          console.warn(`Parsing for ${format} format not yet implemented`);
          vertices = [[0, 0, 0], [1, 0, 0], [0, 1, 0]];
          faces = [[0, 1, 2]];
        }

        // Calculate bounding box
        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

        vertices.forEach(([x, y, z]) => {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          minZ = Math.min(minZ, z);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
          maxZ = Math.max(maxZ, z);
        });

        const meshId = Math.random().toString(36).substr(2, 9);
        
        const newMesh = {
          id: meshId,
          filename: file.name,
          format: format as 'stl' | '3mf' | 'obj' | 'step' | 'iges',
          uploadDate: new Date(),
          vertices: vertices.map(([x, y, z]) => ({ x, y, z })),
          faces,
          scale: 1,
          boundingBox: {
            min: { x: minX, y: minY, z: minZ },
            max: { x: maxX, y: maxY, z: maxZ },
          },
          repairStatus: 'clean' as const,
          issuesFound: [],
        };

        addImportedMesh(newMesh);
        onMeshImported?.(meshId);
      } catch (error) {
        console.error('Error parsing mesh file:', error);
        alert('Error parsing mesh file. Please check the file format.');
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const handleExport = () => {
    // In production, implement actual export logic
    console.log(`Exporting in ${exportFormat} format`);
    alert(`Export in ${exportFormat.toUpperCase()} format would be implemented here`);
  };

  return (
    <div className="mesh-import-export">
      <h3>Mesh Management</h3>
      
      <div className="section">
        <h4>Import 3D Mesh</h4>
        <input
          ref={fileInputRef}
          type="file"
          accept=".stl,.3mf,.obj,.step,.iges"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
        <button 
          className="btn btn-primary"
          onClick={() => fileInputRef.current?.click()}
        >
          📁 Upload Mesh (STL, 3MF, OBJ, STEP)
        </button>
      </div>

      {importedMeshes.length > 0 && (
        <div className="section">
          <h4>Imported Meshes ({importedMeshes.length})</h4>
          {importedMeshes.map((mesh) => (
            <div key={mesh.id} className="mesh-item">
              <div className="mesh-info">
                <span className="mesh-name">{mesh.filename}</span>
                <span className={`status ${mesh.repairStatus}`}>
                  {mesh.repairStatus.replace('-', ' ')}
                </span>
              </div>
              <div className="mesh-details">
                <small>
                  Vertices: {mesh.vertices?.length || 0} | Faces: {mesh.faces?.length || 0}
                </small>
              </div>
              <div className="mesh-actions">
                {mesh.repairStatus === 'needs-repair' && (
                  <button
                    className="btn-small btn-success"
                    onClick={() => repairMesh(mesh.id)}
                  >
                    🔧 Repair
                  </button>
                )}
                <button
                  className="btn-small btn-danger"
                  onClick={() => removeImportedMesh(mesh.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="section">
        <h4>Export as</h4>
        <div className="export-options">
          {(['stl', '3mf', 'obj', 'step', 'json'] as const).map((fmt) => (
            <button
              key={fmt}
              className={`export-btn ${exportFormat === fmt ? 'active' : ''}`}
              onClick={() => setExportFormat(fmt)}
            >
              .{fmt.toUpperCase()}
            </button>
          ))}
        </div>
        <button className="btn btn-secondary" onClick={handleExport}>
          💾 Export Scene
        </button>
      </div>
    </div>
  );
};
