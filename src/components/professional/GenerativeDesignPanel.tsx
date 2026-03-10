import React from 'react';
import { useProfessionalStore } from '../../store/professionalStore';
import './GenerativeDesignPanel.css';

interface GenerativeDesignPanelProps {
  selectedObjectId: string | null;
}

export const GenerativeDesignPanel: React.FC<GenerativeDesignPanelProps> = ({
  selectedObjectId,
}) => {
  const designGoals = useProfessionalStore((state) => state.designGoals);
  const generativeSolutions = useProfessionalStore((state) => state.generativeSolutions);
  const isGenerativeRunning = useProfessionalStore((state) => state.isGenerativeRunning);
  const addDesignGoal = useProfessionalStore((state) => state.addDesignGoal);
  const removeDesignGoal = useProfessionalStore((state) => state.removeDesignGoal);
  const addGenerativeSolution = useProfessionalStore((state) => state.addGenerativeSolution);
  const selectGenerativeSolution = useProfessionalStore((state) => state.selectGenerativeSolution);
  const setGenerativeRunning = useProfessionalStore((state) => state.setGenerativeRunning);

  const goals = [
    { id: 'minimize-weight', label: 'Minimize Weight', emoji: '⚖️' },
    { id: 'maximize-strength', label: 'Maximize Strength', emoji: '💪' },
    { id: 'minimize-cost', label: 'Minimize Cost', emoji: '💰' },
    { id: 'optimize-deflection', label: 'Optimize Deflection', emoji: '📐' },
  ] as const;

  const toggleGoal = (goalId: typeof goals[number]['id']) => {
    const exists = designGoals.find((g) => g.id === goalId);
    if (exists) {
      removeDesignGoal(goalId);
    } else {
      addDesignGoal({
        id: goalId,
        type: goalId,
        weight: 1,
      });
    }
  };

  const runGenerativeDesign = () => {
    if (!selectedObjectId) {
      alert('Please select an object first');
      return;
    }

    if (designGoals.length === 0) {
      alert('Please select at least one design goal');
      return;
    }

    setGenerativeRunning(true);

    // Simulate generative design process
    setTimeout(() => {
      // Add mock solutions
      for (let i = 0; i < 5; i++) {
        const solution: any = {
          id: Math.random().toString(36).substr(2, 9),
          score: 60 + Math.random() * 40,
          carbonFootprint: 2 + Math.random() * 3,
          materialWaste: 5 + Math.random() * 20,
          estimatedCost: 50 + Math.random() * 200,
          designVariation: {},
          createdAt: new Date(),
        };
        addGenerativeSolution(solution);
      }

      setGenerativeRunning(false);
      alert('Generated 5 design variations!');
    }, 4000);
  };

  return (
    <div className="generative-design-panel">
      <h3>AI Generative Design</h3>

      <div className="section">
        <h4>Design Goals</h4>
        <div className="goals-grid">
          {goals.map((goal) => (
            <button
              key={goal.id}
              className={`goal-btn ${designGoals.find((g) => g.id === goal.id) ? 'active' : ''}`}
              onClick={() => toggleGoal(goal.id)}
            >
              <span className="emoji">{goal.emoji}</span>
              <span>{goal.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <button
          className="btn btn-primary generate-btn"
          onClick={runGenerativeDesign}
          disabled={isGenerativeRunning || !selectedObjectId || designGoals.length === 0}
        >
          {isGenerativeRunning ? '⏳ Generating...' : '🚀 Generate Designs'}
        </button>
        {isGenerativeRunning && (
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
        )}
      </div>

      {generativeSolutions.length > 0 && (
        <div className="section">
          <h4>Solutions ({generativeSolutions.length})</h4>
          <div className="solutions-list">
            {generativeSolutions
              .sort((a, b) => b.score - a.score)
              .map((solution, index) => (
                <div key={solution.id} className="solution-card">
                  <div className="solution-rank">#{index + 1}</div>
                  <div className="solution-score">
                    <div className="score-bar">
                      <div
                        className="score-fill"
                        style={{ width: `${solution.score}%` }}
                      ></div>
                    </div>
                    <span>{solution.score.toFixed(1)}</span>
                  </div>
                  <div className="solution-metrics">
                    <div className="metric">
                      <span className="label">Carbon:</span>
                      <span className="value">{solution.carbonFootprint.toFixed(2)} kg</span>
                    </div>
                    <div className="metric">
                      <span className="label">Waste:</span>
                      <span className="value">{solution.materialWaste.toFixed(1)}%</span>
                    </div>
                    <div className="metric">
                      <span className="label">Cost:</span>
                      <span className="value">${solution.estimatedCost.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    className="btn-small btn-success"
                    onClick={() => selectGenerativeSolution(solution.id)}
                  >
                    ✓ Apply
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {!selectedObjectId && (
        <div className="empty-state">
          <p>Select an object to generate designs</p>
        </div>
      )}
    </div>
  );
};
