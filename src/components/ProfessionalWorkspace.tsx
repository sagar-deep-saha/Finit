import React, { useState } from 'react';
import { PropertiesPanel } from './PropertiesPanel';
import { MeshImportExport } from './professional/MeshImportExport';
import { SimulationPanel } from './professional/SimulationPanel';
import { GenerativeDesignPanel } from './professional/GenerativeDesignPanel';
import { ManufacturingPanel } from './professional/ManufacturingPanel';
import './ProfessionalWorkspace.css';

interface ProfessionalWorkspaceProps {
  selectedObjectId: string | null;
}

type PanelType = 'properties' | 'mesh' | 'simulation' | 'generative' | 'manufacturing';

export const ProfessionalWorkspace: React.FC<ProfessionalWorkspaceProps> = ({
  selectedObjectId,
}) => {
  const [activePanel, setActivePanel] = useState<PanelType>('properties');

  const panels: { id: PanelType; label: string; icon: string }[] = [
    { id: 'properties', label: 'Properties', icon: '⚙️' },
    { id: 'mesh', label: 'Mesh', icon: '📦' },
    { id: 'simulation', label: 'Analysis', icon: '📊' },
    { id: 'generative', label: 'AI Design', icon: '🤖' },
    { id: 'manufacturing', label: 'CAM', icon: '⚙️' },
  ];

  return (
    <div className="professional-workspace">
      <div className="panel-tabs">
        {panels.map((panel) => (
          <button
            key={panel.id}
            className={`panel-tab ${activePanel === panel.id ? 'active' : ''}`}
            onClick={() => setActivePanel(panel.id)}
            title={panel.label}
          >
            <span className="icon">{panel.icon}</span>
            <span className="label">{panel.label}</span>
          </button>
        ))}
      </div>

      <div className="panel-content">
        {activePanel === 'properties' && (
          <PropertiesPanel />
        )}
        {activePanel === 'mesh' && (
          <MeshImportExport />
        )}
        {activePanel === 'simulation' && (
          <SimulationPanel selectedObjectId={selectedObjectId} />
        )}
        {activePanel === 'generative' && (
          <GenerativeDesignPanel selectedObjectId={selectedObjectId} />
        )}
        {activePanel === 'manufacturing' && (
          <ManufacturingPanel selectedObjectId={selectedObjectId} />
        )}
      </div>
    </div>
  );
};
