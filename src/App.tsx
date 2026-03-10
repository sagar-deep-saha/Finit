import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useEditorStore } from './store/editorStore';
import { Scene } from './components/Scene';
import { PropertiesPanel } from './components/PropertiesPanel';
import { ToolsPanel } from './components/ToolsPanel';
import { Outliner } from './components/Outliner';
import { ProfessionalWorkspace } from './components/ProfessionalWorkspace';
import './App.css';

function App() {
  const [showTools, setShowTools] = useState(false);
  const [showProperties, setShowProperties] = useState(false);
  const [showOutliner, setShowOutliner] = useState(true);
  const [professionalMode, setProfessionalMode] = useState(false);
  const selectedObjectId = useEditorStore((state) => state.selectedObjectId);

  return (
    <div className="app-container">
      {/* Header */}
      <div className="app-header">
        <div className="app-title">
          <h1>FINIT - Professional 3D Design</h1>
          <span className={`version ${professionalMode ? 'pro' : ''}`}>
            v2.0 {professionalMode && '(Pro)'}
          </span>
        </div>
        <div className="header-buttons">
          <button
            className={`header-btn ${professionalMode ? 'active' : ''}`}
            onClick={() => setProfessionalMode(!professionalMode)}
            title="Toggle Professional Mode"
          >
            {professionalMode ? '🔧' : '📐'} Pro Mode
          </button>
          <button
            className={`header-btn ${showOutliner ? 'active' : ''}`}
            onClick={() => setShowOutliner(!showOutliner)}
            title="Toggle Outliner"
          >
            Outliner
          </button>
          <button
            className={`header-btn ${showTools ? 'active' : ''}`}
            onClick={() => setShowTools(!showTools)}
            title="Toggle Tools"
          >
            Tools
          </button>
          <button
            className={`header-btn ${showProperties && !professionalMode ? 'active' : ''}`}
            onClick={() => setShowProperties(!showProperties)}
            title="Toggle Properties"
            disabled={professionalMode}
          >
            Properties
          </button>
        </div>
      </div>

      {/* Main workspace */}
      <div className="workspace">
        {/* Left panel - Outliner */}
        {showOutliner && (
          <div className="left-panel">
            <Outliner onClose={() => setShowOutliner(false)} />
          </div>
        )}

        {/* Center - 3D Viewport */}
        <div className="viewport">
          <Canvas
            shadows
            camera={{
              position: [10, 10, 10],
              fov: 50,
              near: 0.1,
              far: 1000,
            }}
            style={{
              background: '#1a1a1a',
            }}
          >
            <Scene />
          </Canvas>
          <div className="viewport-info">
            <div className="info-badge">
              <p>Right-click + drag to rotate | Scroll to zoom | Middle-click + drag to pan</p>
            </div>
          </div>
        </div>

        {/* Right panel - Properties or Professional */}
        {professionalMode ? (
          <div className="right-panel professional-panel">
            <ProfessionalWorkspace selectedObjectId={selectedObjectId} />
          </div>
        ) : (
          <>
            {/* Left-center panel - Tools */}
            {showTools && (
              <div className="right-panel tools-section">
                <ToolsPanel onClose={() => setShowTools(false)} />
              </div>
            )}

            {/* Right panel - Properties */}
            {showProperties && (
              <div className="right-panel">
                <PropertiesPanel onClose={() => setShowProperties(false)} />
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="app-footer">
        <span>© 2026 FINIT - Professional 3D Design in Browser</span>
      </div>
    </div>
  );
}

export default App;
