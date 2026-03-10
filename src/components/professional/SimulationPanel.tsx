import React from 'react';
import { useProfessionalStore } from '../../store/professionalStore';
import './SimulationPanel.css';

interface SimulationPanelProps {
  selectedObjectId: string | null;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({ selectedObjectId }) => {
  const simulationResults = useProfessionalStore((state) => state.simulationResults);
  const currentSimulationType = useProfessionalStore((state) => state.currentSimulationType);
  const setCurrentSimulationType = useProfessionalStore((state) => state.setCurrentSimulationType);
  const isGenerativeRunning = useProfessionalStore((state) => state.isGenerativeRunning);
  const setGenerativeRunning = useProfessionalStore((state) => state.setGenerativeRunning);

  const objectResults = simulationResults.filter((r) => r.objectId === selectedObjectId);

  const simulationTypes = ['stress', 'thermal', 'fluid', 'impact', 'vibration'] as const;

  const runSimulation = (type: typeof simulationTypes[number]) => {
    if (!selectedObjectId) {
      alert('Please select an object first');
      return;
    }

    setCurrentSimulationType(type);
    setGenerativeRunning(true);

    // Simulate analysis delay
    setTimeout(() => {
      const mockResult = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        objectId: selectedObjectId,
        timeStep: 0,
        maxValue: Math.random() * 500,
        minValue: 0,
        averageValue: Math.random() * 250,
        heatmapData: [],
        maxStressLocation: { x: 0, y: 0, z: 0 },
        safetyFactor: 2.5 + Math.random(),
        analysisTime: 15 + Math.random() * 30,
        timestamp: new Date(),
      };

      // Add to results (in real app, update store)
      console.log('Simulation complete:', mockResult);
      setGenerativeRunning(false);
      setCurrentSimulationType(null);
      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} simulation complete!`);
    }, 3000);
  };

  return (
    <div className="simulation-panel">
      <h3>Analysis & Simulation</h3>

      <div className="section">
        <h4>Available Analyses</h4>
        <div className="simulation-buttons">
          {simulationTypes.map((type) => (
            <button
              key={type}
              className={`sim-btn ${currentSimulationType === type ? 'active' : ''}`}
              onClick={() => runSimulation(type)}
              disabled={isGenerativeRunning || !selectedObjectId}
              title={`${type.charAt(0).toUpperCase() + type.slice(1)} Analysis`}
            >
              {type === 'stress' && '⚡'}
              {type === 'thermal' && '🔥'}
              {type === 'fluid' && '💧'}
              {type === 'impact' && '💥'}
              {type === 'vibration' && '📊'}
              <span>{type}</span>
            </button>
          ))}
        </div>
        {isGenerativeRunning && (
          <div className="loading">
            <div className="spinner"></div>
            Running analysis...
          </div>
        )}
      </div>

      {objectResults.length > 0 && (
        <div className="section">
          <h4>Results ({objectResults.length})</h4>
          {objectResults.map((result) => (
            <div key={result.id} className="result-item">
              <div className="result-header">
                <span className="result-type">{result.type.toUpperCase()}</span>
                <span className="result-safety">
                  SF: {result.safetyFactor.toFixed(2)}
                </span>
              </div>
              <div className="result-values">
                <div className="value-row">
                  <span>Max Value:</span>
                  <span className="value">{result.maxValue.toFixed(2)}</span>
                </div>
                <div className="value-row">
                  <span>Avg Value:</span>
                  <span className="value">{result.averageValue.toFixed(2)}</span>
                </div>
                <div className="value-row">
                  <span>Analysis Time:</span>
                  <span className="value">{result.analysisTime.toFixed(1)}s</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!selectedObjectId && (
        <div className="empty-state">
          <p>Select an object to run analysis</p>
        </div>
      )}
    </div>
  );
};
