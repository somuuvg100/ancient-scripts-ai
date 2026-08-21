import { useState } from 'react';
import './App.css';
import ImageUpload from './components/ImageUpload.tsx';
import PipelineVisualizer from './components/PipelineVisualizer.tsx';
import ResultsDashboard from './components/ResultsDashboard.tsx';
import type { AnalysisResult } from './components/ResultsDashboard.tsx';

interface ImageMeta {
  name: string;
  sizeKb: number;
  dimensions?: string;
}

function App() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imageMeta, setImageMeta] = useState<ImageMeta | null>(null);
  const [analysisStage, setAnalysisStage] = useState<number>(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showBoxes, setShowBoxes] = useState(true);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    const url = URL.createObjectURL(file);
    setImagePreviewUrl(url);
    
    // Read image dimensions
    const img = new Image();
    img.src = url;
    img.onload = () => {
      setImageMeta({
        name: file.name,
        sizeKb: Math.round(file.size / 1024),
        dimensions: `${img.naturalWidth} × ${img.naturalHeight} px`
      });
    };

    setAnalysisStage(0);
    setResult(null);
  };

  const startAnalysis = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    setAnalysisStage(1); // 1: Preprocessing
    
    const formData = new FormData();
    formData.append('file', selectedImage);

    try {
      // Step through research stages
      setTimeout(() => setAnalysisStage(2), 600); // 2: Script ID
      setTimeout(() => setAnalysisStage(3), 1200); // 3: Glyph Segmentation
      setTimeout(() => setAnalysisStage(4), 1800); // 4: Sign Recognition
      setTimeout(() => setAnalysisStage(5), 2400); // 5: Corpus Matching
      setTimeout(() => setAnalysisStage(6), 3000); // 6: Context Analysis
      setTimeout(() => setAnalysisStage(7), 3600); // 7: Numerical Analysis
      setTimeout(() => setAnalysisStage(8), 4200); // 8: Hypothesis Synthesis
      
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      
      setTimeout(() => {
        setResult(data);
        setAnalysisStage(9); // Complete
        setIsAnalyzing(false);
      }, 4800);
      
    } catch (error) {
      console.error("Error analyzing script:", error);
      setIsAnalyzing(false);
      setAnalysisStage(0);
      alert("Failed to analyze image. Ensure the backend is running at http://localhost:8000");
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-container">
          <span className="logo-icon">𒀭</span>
          <h1>Ancient Scripts AI</h1>
        </div>
        <p className="subtitle">AI-Assisted Computational Epigraphy & Decipherment Research Platform</p>
      </header>

      <main className="app-main">
        {!selectedImage ? (
          <ImageUpload onSelectImage={handleImageSelect} />
        ) : (
          <div className="analysis-container">
            <div className="left-panel">
              <div className="glass-panel image-preview-panel">
                <div className="image-panel-top">
                  <h3>Artifact Image</h3>
                  {imageMeta && (
                    <span className="image-meta-tag">
                      {imageMeta.dimensions || `${imageMeta.sizeKb} KB`}
                    </span>
                  )}
                </div>

                <div className="image-wrapper">
                  <img src={imagePreviewUrl!} alt="Selected Ancient Script" />
                  
                  {/* Real-time Scanner Animation */}
                  {analysisStage >= 1 && analysisStage <= 8 && (
                    <div className="scanner-line"></div>
                  )}

                  {/* Bounding Box Visual Overlay */}
                  {result && showBoxes && (
                    <div className="bounding-boxes-overlay">
                      {result.level_1_observed.glyphs.map((g) => (
                        <div
                          key={g.glyph_id}
                          className="glyph-box-rect"
                          style={{
                            left: `${g.bounding_box.left_pct}%`,
                            top: `${g.bounding_box.top_pct}%`,
                            width: `${g.bounding_box.width_pct}%`,
                            height: `${g.bounding_box.height_pct}%`
                          }}
                          title={`Glyph #${g.glyph_id}: ${g.candidate_sign} (${Math.round(g.confidence_score * 100)}%)`}
                        >
                          <span className="glyph-box-label">#{g.glyph_id} {g.candidate_sign}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {imageMeta && (
                  <div className="file-info-bar">
                    <span className="file-name" title={imageMeta.name}>📄 {imageMeta.name}</span>
                    <span className="file-size">{imageMeta.sizeKb} KB</span>
                  </div>
                )}

                {result && (
                  <div className="overlay-toggle-row">
                    <label className="toggle-label">
                      <input
                        type="checkbox"
                        checked={showBoxes}
                        onChange={(e) => setShowBoxes(e.target.checked)}
                      />
                      <span>Show Glyph Bounding Boxes ({result.level_1_observed.detected_glyph_count})</span>
                    </label>
                  </div>
                )}

                <button 
                  className="btn-primary start-btn" 
                  onClick={startAnalysis}
                  disabled={isAnalyzing || analysisStage === 9}
                >
                  {isAnalyzing ? `Analyzing (Stage ${Math.min(analysisStage, 8)}/8)...` : (analysisStage === 9 ? 'Analysis Complete' : 'Start Epigraphic Analysis')}
                </button>
                <button className="btn-secondary" onClick={() => setSelectedImage(null)}>
                  Upload Different Image
                </button>
              </div>
            </div>
            
            <div className="right-panel">
              {analysisStage > 0 && analysisStage <= 8 && (
                <PipelineVisualizer currentStage={analysisStage} />
              )}
              {result && analysisStage === 9 && (
                <ResultsDashboard result={result} />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
