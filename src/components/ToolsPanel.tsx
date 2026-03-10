import React from 'react';
import { useEditorStore } from '../store/editorStore';
import type { ObjectType } from '../types';
import './ToolsPanel.css';

interface ToolsPanelProps {
  onClose?: () => void;
}

export const ToolsPanel: React.FC<ToolsPanelProps> = ({ onClose }) => {
  const addObject = useEditorStore((state) => state.addObject);
  const addLight = useEditorStore((state) => state.addLight);
  const clearScene = useEditorStore((state) => state.clearScene);
  const exportScene = useEditorStore((state) => state.exportScene);
  const importScene = useEditorStore((state) => state.importScene);
  const backgroundColor = useEditorStore((state) => state.backgroundColor);
  const setBackgroundColor = useEditorStore((state) => state.setBackgroundColor);

  const objectTypes: ObjectType[] = ['cube', 'sphere', 'cylinder', 'cone', 'torus', 'tetrahedron', 'icosahedron'];

  const handleExport = () => {
    const data = exportScene();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'scene.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event: any) => {
          importScene(event.target.result);
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div className="tools-panel">
      <div className="panel-header">
        <h2>Tools</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      <div className="panel-content">
        {/* Objects Section */}
        <div className="section">
          <h3>Add Objects</h3>
          <div className="button-grid">
            {objectTypes.map((type) => (
              <button
                key={type}
                className="btn btn-add"
                onClick={() => addObject(type)}
                title={`Add ${type}`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Lights Section */}
        <div className="section">
          <h3>Add Lights</h3>
          <div className="button-group">
            <button
              className="btn btn-primary"
              onClick={() => addLight('directional')}
            >
              + Directional Light
            </button>
            <button
              className="btn btn-primary"
              onClick={() => addLight('point')}
            >
              + Point Light
            </button>
            <button
              className="btn btn-primary"
              onClick={() => addLight('spot')}
            >
              + Spot Light
            </button>
          </div>
        </div>

        {/* Scene Settings */}
        <div className="section">
          <h3>Scene Settings</h3>
          <div className="property-group">
            <label>Background Color</label>
            <input
              type="color"
              value={backgroundColor}
              onChange={(e) => setBackgroundColor(e.target.value)}
            />
          </div>
        </div>

        {/* File Operations */}
        <div className="section">
          <h3>File</h3>
          <div className="button-group">
            <button className="btn btn-secondary" onClick={handleExport}>
              Export Scene
            </button>
            <button className="btn btn-secondary" onClick={handleImport}>
              Import Scene
            </button>
          </div>
        </div>

        {/* Scene Management */}
        <div className="section">
          <h3>Scene Management</h3>
          <button
            className="btn btn-danger"
            onClick={() => {
              if (confirm('Are you sure you want to clear the entire scene?')) {
                clearScene();
              }
            }}
          >
            Clear Scene
          </button>
        </div>
      </div>
    </div>
  );
};
