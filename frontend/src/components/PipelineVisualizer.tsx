import React from 'react';
import './PipelineVisualizer.css';

interface Props {
  currentStage: number; // 0 to 8, 9 for complete
}

export const researchStages = [
  { id: 1, label: "Image Preprocessing", type: "OBSERVED", desc: "Computing Laplacian variance, sharpness, and CLAHE contrast" },
  { id: 2, label: "Script Identification", type: "PREDICTED", desc: "Classifying writing system family & reading direction" },
  { id: 3, label: "Glyph Segmentation", type: "OBSERVED", desc: "Extracting candidate glyph bounding boxes from contours" },
  { id: 4, label: "Sign Recognition", type: "PREDICTED", desc: "Ranking candidate signs against paleographical topologies" },
  { id: 5, label: "Corpus Matching", type: "CORPUS EVIDENCE", desc: "Querying sequences against indexed tablet databases" },
  { id: 6, label: "Context & Syntax Analysis", type: "INTERPRETATION", desc: "Analyzing header, commodity, and administrative formulas" },
  { id: 7, label: "Numerical Analysis", type: "OBSERVED", desc: "Identifying unit punch impressions and counting systems" },
  { id: 8, label: "Hypothesis Synthesis", type: "INTERPRETATION", desc: "Synthesizing evidence-based readings and uncertainty bounds" }
];

const PipelineVisualizer: React.FC<Props> = ({ currentStage }) => {
  return (
    <div className="glass-panel pipeline-panel fade-in">
      <div className="pipeline-header-row">
        <h3>Computational Epigraphy Pipeline</h3>
        <span className="pipeline-badge-live">
          {currentStage > 8 ? "Analysis Complete" : `Stage ${Math.min(currentStage, 8)} of 8`}
        </span>
      </div>
      
      <div className="pipeline-steps-grid">
        {researchStages.map((stage) => {
          const isActive = currentStage === stage.id;
          const isPast = currentStage > stage.id;
          
          return (
            <div key={stage.id} className={`step-item-v2 ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}>
              <div className="step-indicator-v2">
                {isPast ? '✓' : `0${stage.id}`}
              </div>
              <div className="step-content-v2">
                <div className="step-title-line">
                  <h4>{stage.label}</h4>
                  <span className={`stage-type-tag ${stage.type.toLowerCase().replace(/\s+/g, '-')}`}>
                    {stage.type}
                  </span>
                </div>
                <p>{stage.desc}</p>
                {isActive && (
                  <div className="loading-bar-v2">
                    <div className="loading-progress-v2"></div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PipelineVisualizer;
