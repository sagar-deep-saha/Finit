import React from 'react';
import { useEditorStore } from '../store/editorStore';
import './PropertiesPanel.css';

interface PropertiesPanelProps {
  onClose?: () => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ onClose }) => {
  const selectedObjectId = useEditorStore((state) => state.selectedObjectId);
  const selectedLightId = useEditorStore((state) => state.selectedLightId);
  const objects = useEditorStore((state) => state.objects);
  const lights = useEditorStore((state) => state.lights);
  const updateObject = useEditorStore((state) => state.updateObject);
  const updateLight = useEditorStore((state) => state.updateLight);
  const removeObject = useEditorStore((state) => state.removeObject);
  const removeLight = useEditorStore((state) => state.removeLight);
  const duplicateObject = useEditorStore((state) => state.duplicateObject);

  const selectedObject = objects.find((obj) => obj.id === selectedObjectId);
  const selectedLight = lights.find((light) => light.id === selectedLightId);

  if (!selectedObject && !selectedLight) {
    return (
      <div className="properties-panel">
        <div className="panel-header">
          <h2>Properties</h2>
        </div>
        <div className="panel-content empty">
          <p>Select an object or light to edit properties</p>
        </div>
      </div>
    );
  }

  if (selectedObject) {
    return (
      <div className="properties-panel">
        <div className="panel-header">
          <h2>Object Properties</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="panel-content">
          {/* Object Name */}
          <div className="property-group">
            <label>Name</label>
            <input
              type="text"
              value={selectedObject.name}
              onChange={(e) =>
                updateObject(selectedObject.id, { name: e.target.value })
              }
            />
          </div>

          {/* Position */}
          <div className="property-group">
            <label>Position</label>
            <div className="sub-properties">
              <div className="input-group">
                <label>X</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.position.x}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      position: {
                        ...selectedObject.position,
                        x: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="input-group">
                <label>Y</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.position.y}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      position: {
                        ...selectedObject.position,
                        y: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="input-group">
                <label>Z</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.position.z}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      position: {
                        ...selectedObject.position,
                        z: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* Rotation */}
          <div className="property-group">
            <label>Rotation</label>
            <div className="sub-properties">
              <div className="input-group">
                <label>X</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.rotation.x}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      rotation: {
                        ...selectedObject.rotation,
                        x: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="input-group">
                <label>Y</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.rotation.y}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      rotation: {
                        ...selectedObject.rotation,
                        y: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="input-group">
                <label>Z</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.rotation.z}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      rotation: {
                        ...selectedObject.rotation,
                        z: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* Scale */}
          <div className="property-group">
            <label>Scale</label>
            <div className="sub-properties">
              <div className="input-group">
                <label>X</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.scale.x}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      scale: {
                        ...selectedObject.scale,
                        x: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="input-group">
                <label>Y</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.scale.y}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      scale: {
                        ...selectedObject.scale,
                        y: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="input-group">
                <label>Z</label>
                <input
                  type="number"
                  step="0.1"
                  value={selectedObject.scale.z}
                  onChange={(e) =>
                    updateObject(selectedObject.id, {
                      scale: {
                        ...selectedObject.scale,
                        z: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* Material */}
          <div className="property-group">
            <label>Material Color</label>
            <input
              type="color"
              value={selectedObject.material.color}
              onChange={(e) =>
                updateObject(selectedObject.id, {
                  material: {
                    ...selectedObject.material,
                    color: e.target.value,
                  },
                })
              }
            />
          </div>

          <div className="property-group">
            <label>Metalness ({selectedObject.material.metalness.toFixed(2)})</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={selectedObject.material.metalness}
              onChange={(e) =>
                updateObject(selectedObject.id, {
                  material: {
                    ...selectedObject.material,
                    metalness: parseFloat(e.target.value),
                  },
                })
              }
            />
          </div>

          <div className="property-group">
            <label>Roughness ({selectedObject.material.roughness.toFixed(2)})</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={selectedObject.material.roughness}
              onChange={(e) =>
                updateObject(selectedObject.id, {
                  material: {
                    ...selectedObject.material,
                    roughness: parseFloat(e.target.value),
                  },
                })
              }
            />
          </div>

          {/* Actions */}
          <div className="actions">
            <button
              className="btn btn-secondary"
              onClick={() => duplicateObject(selectedObject.id)}
            >
              Duplicate
            </button>
            <button
              className="btn btn-danger"
              onClick={() => removeObject(selectedObject.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedLight) {
    return (
      <div className="properties-panel">
        <div className="panel-header">
          <h2>Light Properties</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="panel-content">
          {/* Light Name */}
          <div className="property-group">
            <label>Name</label>
            <input
              type="text"
              value={selectedLight.name}
              onChange={(e) =>
                updateLight(selectedLight.id, { name: e.target.value })
              }
            />
          </div>

          {/* Position */}
          {selectedLight.type !== 'ambient' && (
            <div className="property-group">
              <label>Position</label>
              <div className="sub-properties">
                <div className="input-group">
                  <label>X</label>
                  <input
                    type="number"
                    step="0.1"
                    value={selectedLight.position.x}
                    onChange={(e) =>
                      updateLight(selectedLight.id, {
                        position: {
                          ...selectedLight.position,
                          x: parseFloat(e.target.value),
                        },
                      })
                    }
                  />
                </div>
                <div className="input-group">
                  <label>Y</label>
                  <input
                    type="number"
                    step="0.1"
                    value={selectedLight.position.y}
                    onChange={(e) =>
                      updateLight(selectedLight.id, {
                        position: {
                          ...selectedLight.position,
                          y: parseFloat(e.target.value),
                        },
                      })
                    }
                  />
                </div>
                <div className="input-group">
                  <label>Z</label>
                  <input
                    type="number"
                    step="0.1"
                    value={selectedLight.position.z}
                    onChange={(e) =>
                      updateLight(selectedLight.id, {
                        position: {
                          ...selectedLight.position,
                          z: parseFloat(e.target.value),
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Intensity */}
          <div className="property-group">
            <label>Intensity ({selectedLight.intensity.toFixed(2)})</label>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={selectedLight.intensity}
              onChange={(e) =>
                updateLight(selectedLight.id, { intensity: parseFloat(e.target.value) })
              }
            />
          </div>

          {/* Color */}
          <div className="property-group">
            <label>Color</label>
            <input
              type="color"
              value={selectedLight.color}
              onChange={(e) =>
                updateLight(selectedLight.id, { color: e.target.value })
              }
            />
          </div>

          {/* Actions */}
          {selectedLight.type !== 'ambient' && (
            <div className="actions">
              <button
                className="btn btn-danger"
                onClick={() => removeLight(selectedLight.id)}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
};
