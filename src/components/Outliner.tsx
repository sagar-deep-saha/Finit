import React from 'react';
import { useEditorStore } from '../store/editorStore';
import './Outliner.css';

interface OutlinerProps {
  onClose?: () => void;
}

export const Outliner: React.FC<OutlinerProps> = ({ onClose }) => {
  const objects = useEditorStore((state) => state.objects);
  const lights = useEditorStore((state) => state.lights);
  const selectedObjectId = useEditorStore((state) => state.selectedObjectId);
  const selectedLightId = useEditorStore((state) => state.selectedLightId);
  const selectObject = useEditorStore((state) => state.selectObject);
  const selectLight = useEditorStore((state) => state.selectLight);

  return (
    <div className="outliner">
      <div className="panel-header">
        <h2>Outliner</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      <div className="panel-content">
        {/* Objects Section */}
        <div className="outliner-section">
          <h3 className="section-title">Objects</h3>
          <div className="outliner-list">
            {objects.length === 0 ? (
              <p className="empty-message">No objects in scene</p>
            ) : (
              objects.map((obj) => (
                <div
                  key={obj.id}
                  className={`outliner-item ${
                    selectedObjectId === obj.id ? 'selected' : ''
                  }`}
                  onClick={() => selectObject(obj.id)}
                >
                  <span className="item-icon">■</span>
                  <span className="item-name">{obj.name}</span>
                  <span className="item-type">({obj.type})</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Lights Section */}
        <div className="outliner-section">
          <h3 className="section-title">Lights</h3>
          <div className="outliner-list">
            {lights.length === 0 ? (
              <p className="empty-message">No lights in scene</p>
            ) : (
              lights.map((light) => (
                <div
                  key={light.id}
                  className={`outliner-item light-item ${
                    selectedLightId === light.id ? 'selected' : ''
                  }`}
                  onClick={() => selectLight(light.id)}
                >
                  <span className="item-icon">☀</span>
                  <span className="item-name">{light.name}</span>
                  <span className="item-type">({light.type})</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
