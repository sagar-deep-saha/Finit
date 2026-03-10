import React from 'react';
import { useProfessionalStore } from '../../store/professionalStore';
import './ManufacturingPanel.css';

interface ManufacturingPanelProps {
  selectedObjectId: string | null;
}

export const ManufacturingPanel: React.FC<ManufacturingPanelProps> = ({
  selectedObjectId,
}) => {
  const toolpaths = useProfessionalStore((state) => state.toolpaths);
  const additivePreprations = useProfessionalStore((state) => state.additivePreprations);
  const materialsLibrary = useProfessionalStore((state) => state.materialsLibrary);
  const addToolpath = useProfessionalStore((state) => state.addToolpath);
  const addAdditivePrepration = useProfessionalStore((state) => state.addAdditivePrepration);
  const removeToolpath = useProfessionalStore((state) => state.removeToolpath);

  const cncMethods = ['cnc-3axis', 'cnc-5axis', 'turning', 'turn-mill'] as const;
  const additiveMethods = ['fdm-3dprinting', 'sla-3dprinting', 'metal-3dprinting'] as const;

  const generateCNCToolpath = (method: typeof cncMethods[number]) => {
    if (!selectedObjectId) {
      alert('Please select an object');
      return;
    }

    const toolpath = {
      id: Math.random().toString(36).substr(2, 9),
      objectId: selectedObjectId,
      manufacturingMethod: method,
      toolType: 'Endmill',
      toolDiameter: 6,
      feedRate: 100,
      spindleSpeed: 5000,
      depth: 5,
      numberOfPasses: 3,
      estimatedTime: 45 + Math.random() * 120,
      coordinates: [],
    };

    addToolpath(toolpath);
    alert(`CNC ${method.toUpperCase()} toolpath generated`);
  };

  const generateAdditivePrepration = (method: typeof additiveMethods[number]) => {
    if (!selectedObjectId) {
      alert('Please select an object');
      return;
    }

    const prep = {
      id: Math.random().toString(36).substr(2, 9),
      objectId: selectedObjectId,
      orientation: { x: 0, y: 0, z: 0 },
      supportStructure: {
        enabled: true,
        type: 'tree' as const,
        density: 15,
      },
      buildTime: 120 + Math.random() * 300,
      materialWeight: 50 + Math.random() * 200,
      failureProbability: 2 + Math.random() * 5,
      estimatedCost: 30 + Math.random() * 150,
    };

    addAdditivePrepration(prep);
    alert(`Additive ${method.toUpperCase()} preparation generated`);
  };

  return (
    <div className="manufacturing-panel">
      <h3>Smart Manufacturing (CAM)</h3>

      {/* CNC Machining Section */}
      <div className="section">
        <h4>CNC Machining</h4>
        <div className="method-buttons">
          {cncMethods.map((method) => (
            <button
              key={method}
              className="method-btn"
              onClick={() => generateCNCToolpath(method)}
              disabled={!selectedObjectId}
            >
              <span className="icon">⚙️</span>
              <span className="label">{method.replace('cnc-', '').toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Additive Manufacturing Section */}
      <div className="section">
        <h4>Additive Manufacturing (3D Printing)</h4>
        <div className="method-buttons">
          {additiveMethods.map((method) => (
            <button
              key={method}
              className="method-btn additive"
              onClick={() => generateAdditivePrepration(method)}
              disabled={!selectedObjectId}
            >
              <span className="icon">🖨️</span>
              <span className="label">{method.replace('-3dprinting', '').toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Toolpaths Section */}
      {toolpaths.length > 0 && (
        <div className="section">
          <h4>CNC Toolpaths ({toolpaths.length})</h4>
          <div className="toolpaths-list">
            {toolpaths.map((tp) => (
              <div key={tp.id} className="toolpath-card">
                <div className="toolpath-header">
                  <span className="method">{tp.manufacturingMethod}</span>
                  <span className="time">{tp.estimatedTime.toFixed(0)} min</span>
                </div>
                <div className="toolpath-details">
                  <div className="detail">
                    <span>Tool:</span>
                    <span className="value">{tp.toolDiameter}mm {tp.toolType}</span>
                  </div>
                  <div className="detail">
                    <span>Speed:</span>
                    <span className="value">{tp.spindleSpeed} RPM</span>
                  </div>
                  <div className="detail">
                    <span>Feed:</span>
                    <span className="value">{tp.feedRate} mm/min</span>
                  </div>
                </div>
                <button
                  className="btn-small btn-danger"
                  onClick={() => removeToolpath(tp.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Additive Preparations Section */}
      {additivePreprations.length > 0 && (
        <div className="section">
          <h4>3D Print Preparations ({additivePreprations.length})</h4>
          <div className="additive-list">
            {additivePreprations.map((prep) => (
              <div key={prep.id} className="additive-card">
                <div className="additive-header">
                  <div className="build-info">
                    <div className="info-item">
                      <span className="label">Build Time:</span>
                      <span className="value">{(prep.buildTime / 60).toFixed(1)}h</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Weight:</span>
                      <span className="value">{prep.materialWeight.toFixed(1)}g</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Cost:</span>
                      <span className="value">${prep.estimatedCost.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <div className="support-info">
                  <span>Support: {prep.supportStructure.type} ({prep.supportStructure.density}%)</span>
                  <span
                    className={`risk ${
                      prep.failureProbability > 5 ? 'high' : 'low'
                    }`}
                  >
                    Risk: {prep.failureProbability.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Materials Section */}
      <div className="section">
        <h4>Available Materials ({materialsLibrary.length})</h4>
        <div className="materials-list">
          {materialsLibrary.map((material) => (
            <div key={material.id} className="material-card">
              <div className="material-name">{material.name}</div>
              <div className="material-specs">
                <span>Density: {material.density} kg/m³</span>
                <span>Cost: ${material.cost}/kg</span>
                <span>Carbon: {material.carbonFootprint} kg CO₂/kg</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!selectedObjectId && (
        <div className="empty-state">
          <p>Select an object to prepare for manufacturing</p>
        </div>
      )}
    </div>
  );
};
