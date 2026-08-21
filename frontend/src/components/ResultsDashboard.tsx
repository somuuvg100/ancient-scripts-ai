import React, { useState } from 'react';
import './ResultsDashboard.css';

export interface BoundingBox {
  left_pct: number;
  top_pct: number;
  width_pct: number;
  height_pct: number;
  raw_box: number[];
}

export interface CandidateSign {
  sign_id: string;
  name: string;
  confidence: number;
}

export interface GlyphData {
  glyph_id: number;
  bounding_box: BoundingBox;
  candidate_sign: string;
  unicode_symbol: string;
  label: string;
  sign_category: string;
  confidence_score: number;
  segmentation_quality: number;
  candidates: CandidateSign[];
  paleographic_notes: string;
}

export interface ImageQuality {
  dimensions: string;
  aspect_ratio: number;
  sharpness_laplacian_var: number;
  raw_contrast_std: number;
  enhanced_contrast_std: number;
  mean_brightness: number;
  quality_score: number;
  surface_visibility: string;
  damage_level: string;
  is_photometric_real: boolean;
}

export interface ScriptClassification {
  top_prediction: string;
  confidence: number;
  is_model_demo: boolean;
  model_architecture: string;
  alternatives: Array<{ script: string; confidence: number }>;
  estimated_period: string;
  provenance: string;
  reading_direction: string;
}

export interface SequenceMatch {
  sequence: string;
  tablet_references: string[];
  frequency_in_sample: number;
  syntactic_role: string;
}

export interface CorpusEvidence {
  corpus_name: string;
  catalog_entries_indexed: number;
  strong_sequence_matches: SequenceMatch[];
  metrological_pattern: {
    system_detected: string;
    numerical_tokens_observed: string;
    interpretation: string;
  };
}

export interface Hypothesis {
  rank: number;
  title: string;
  confidence: number;
  reconstructed_reading: string;
  supporting_evidence: string[];
  uncertainties_and_limitations: string[];
}

export interface AnalysisResult {
  artifact_metadata: {
    inferred_script: string;
    period: string;
    provenance: string;
    reading_direction: string;
    medium: string;
  };
  level_1_observed: {
    image_quality: ImageQuality;
    detected_glyph_count: number;
    glyphs: GlyphData[];
  };
  level_2_predicted: {
    script_classification: ScriptClassification;
  };
  level_3_corpus_evidence: CorpusEvidence;
  level_4_interpretation: {
    context_analysis: {
      sequence_structure: string;
      possible_domains: string[];
      grammatical_assessment: string;
    };
    hypotheses: Hypothesis[];
  };
  pipeline_stages: Array<{
    id: number;
    name: string;
    status: string;
    type: string;
    details: string;
  }>;
  research_report_markdown: string;
  scientific_disclaimer: string;
}

interface Props {
  result: AnalysisResult;
}

type TabKey = 'hypotheses' | 'glyphs' | 'corpus' | 'metrics' | 'report';

const ResultsDashboard: React.FC<Props> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<TabKey>('hypotheses');
  const [selectedGlyphId, setSelectedGlyphId] = useState<number>(1);
  const [copiedReport, setCopiedReport] = useState(false);

  const { level_1_observed, level_2_predicted, level_3_corpus_evidence, level_4_interpretation } = result;
  const script = level_2_predicted.script_classification;
  const selectedGlyph = level_1_observed.glyphs.find(g => g.glyph_id === selectedGlyphId) || level_1_observed.glyphs[0];

  const handleCopyReport = () => {
    navigator.clipboard.writeText(result.research_report_markdown);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  return (
    <div className="glass-panel results-panel-enhanced fade-in">
      {/* Scientific Framework Status Bar */}
      <div className="scientific-levels-bar">
        <div className="sc-chip observed">
          <span className="sc-dot"></span>
          <span>1. OBSERVED (Image Metrics & Contours)</span>
        </div>
        <div className="sc-chip predicted">
          <span className="sc-dot"></span>
          <span>2. PREDICTED (Model Classification)</span>
        </div>
        <div className="sc-chip corpus">
          <span className="sc-dot"></span>
          <span>3. CORPUS EVIDENCE (Indexed Sign Matches)</span>
        </div>
        <div className="sc-chip interpretation">
          <span className="sc-dot"></span>
          <span>4. INTERPRETATION (Research Hypotheses)</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="results-top-header">
        <div className="header-titles">
          <div className="title-row">
            <span className="script-icon-large">𓉐</span>
            <div>
              <div className="title-with-badge">
                <h3>{script.top_prediction}</h3>
                {script.is_model_demo && <span className="demo-indicator-pill">Demo ML Classifier</span>}
              </div>
              <p className="period-text">{script.estimated_period} • {script.provenance}</p>
            </div>
          </div>
        </div>

        <div className="summary-meta-badges">
          <div className="meta-pill">
            <span className="meta-label">Reading Direction</span>
            <span className="meta-val">{script.reading_direction}</span>
          </div>
          <div className="meta-pill highlight">
            <span className="meta-label">Candidate Glyphs</span>
            <span className="meta-val">{level_1_observed.detected_glyph_count} Observed</span>
          </div>
          <div className="meta-pill">
            <span className="meta-label">Sharpness (Laplacian)</span>
            <span className="meta-val">{level_1_observed.image_quality.sharpness_laplacian_var}</span>
          </div>
          <div className="meta-pill confidence-pill">
            <span className="meta-label">Top Hypothesis Match</span>
            <span className="meta-val">{Math.round(level_4_interpretation.hypotheses[0]?.confidence * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'hypotheses' ? 'active' : ''}`}
          onClick={() => setActiveTab('hypotheses')}
        >
          📜 Hypotheses ({level_4_interpretation.hypotheses.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'glyphs' ? 'active' : ''}`}
          onClick={() => setActiveTab('glyphs')}
        >
          🔍 Sign Table & Candidates ({level_1_observed.glyphs.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'corpus' ? 'active' : ''}`}
          onClick={() => setActiveTab('corpus')}
        >
          🏛️ Corpus & Metrology
        </button>
        <button
          className={`tab-btn ${activeTab === 'metrics' ? 'active' : ''}`}
          onClick={() => setActiveTab('metrics')}
        >
          🔬 Observed Image Metrics
        </button>
        <button
          className={`tab-btn ${activeTab === 'report' ? 'active' : ''}`}
          onClick={() => setActiveTab('report')}
        >
          📋 Exportable Research Report
        </button>
      </div>

      {/* TAB 1: Hypotheses */}
      {activeTab === 'hypotheses' && (
        <div className="tab-content fade-in">
          <div className="level-disclaimer-card">
            <strong>LEVEL 4 — RESEARCH INTERPRETATIONS:</strong> Reconstructed semantic readings formulated from observed glyph syntax and reference catalog parallels.
          </div>
          <div className="hypotheses-list">
            {level_4_interpretation.hypotheses.map((hyp) => {
              const matchPct = Math.round(hyp.confidence * 100);
              return (
                <div key={hyp.rank} className="hypothesis-deep-card selected">
                  <div className="hyp-top-bar">
                    <div className="rank-and-title">
                      <span className="rank-badge">#{hyp.rank}</span>
                      <div>
                        <h4 className="meaning-title">"{hyp.title}"</h4>
                        <span className="confidence-tag">{matchPct}% Research Confidence</span>
                      </div>
                    </div>
                    <div className="confidence-meter-container">
                      <div className="meter-bg">
                        <div
                          className="meter-fill"
                          style={{
                            width: `${matchPct}%`,
                            background: matchPct > 50 ? '#10b981' : (matchPct > 20 ? '#f59e0b' : '#6b7280')
                          }}
                        ></div>
                      </div>
                      <span className="expand-indicator">{matchPct}%</span>
                    </div>
                  </div>

                  <div className="hyp-expanded-content">
                    <div className="reconstruction-box">
                      <span className="reconstruction-tag">Hypothetical Reading & Translation</span>
                      <blockquote className="reconstruction-text">
                        "{hyp.reconstructed_reading}"
                      </blockquote>
                    </div>

                    <div className="evidence-split-grid">
                      <div className="evidence-col positive">
                        <span className="evidence-heading">✓ Supporting Observed & Corpus Evidence</span>
                        <ul>
                          {hyp.supporting_evidence.map((ev, idx) => (
                            <li key={idx}>{ev}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="evidence-col warning">
                        <span className="evidence-heading">⚠️ Uncertainties & Scientific Limitations</span>
                        <ul>
                          {hyp.uncertainties_and_limitations.map((un, idx) => (
                            <li key={idx}>{un}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Glyph Table & Candidates */}
      {activeTab === 'glyphs' && (
        <div className="tab-content fade-in">
          <div className="level-disclaimer-card">
            <strong>LEVEL 1 & 2 — GLYPH SEGMENTATION & CANDIDATE RANKING:</strong> Contours directly segmented from the image with multi-candidate sign likelihoods.
          </div>
          
          <div className="glyph-table-container">
            <table className="glyph-epigraphy-table">
              <thead>
                <tr>
                  <th>Pos</th>
                  <th>Symbol</th>
                  <th>Assigned Sign</th>
                  <th>Confidence</th>
                  <th>Segmentation Quality</th>
                  <th>Category</th>
                  <th>Bounding Box [X, Y, W, H]</th>
                </tr>
              </thead>
              <tbody>
                {level_1_observed.glyphs.map((g) => (
                  <tr
                    key={g.glyph_id}
                    className={selectedGlyphId === g.glyph_id ? 'active-row' : ''}
                    onClick={() => setSelectedGlyphId(g.glyph_id)}
                  >
                    <td>#{g.glyph_id}</td>
                    <td className="table-symbol">{g.unicode_symbol}</td>
                    <td className="font-mono font-bold text-amber">{g.candidate_sign}</td>
                    <td>{Math.round(g.confidence_score * 100)}%</td>
                    <td>
                      <span className="quality-pill">
                        {Math.round(g.segmentation_quality * 100)}%
                      </span>
                    </td>
                    <td><span className="category-tag">{g.sign_category}</span></td>
                    <td className="font-mono text-muted">
                      [{g.bounding_box.raw_box.join(', ')}]
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedGlyph && (
            <div className="glyph-deep-inspector fade-in">
              <div className="inspector-head">
                <span className="inspector-char">{selectedGlyph.unicode_symbol}</span>
                <div>
                  <h4>Grapheme #{selectedGlyph.glyph_id}: {selectedGlyph.candidate_sign} ({selectedGlyph.label})</h4>
                  <p className="notes-line">{selectedGlyph.paleographic_notes}</p>
                </div>
              </div>
              
              <div className="candidates-list-row">
                <span className="candidates-label">Ranked Sign Candidates:</span>
                <div className="candidate-badges">
                  {selectedGlyph.candidates.map((cand, cIdx) => (
                    <div key={cIdx} className="cand-pill">
                      <span className="cand-name">{cand.name}</span>
                      <span className="cand-conf">{Math.round(cand.confidence * 100)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Corpus & Metrology */}
      {activeTab === 'corpus' && (
        <div className="tab-content fade-in">
          <div className="level-disclaimer-card">
            <strong>LEVEL 3 — CORPUS EVIDENCE:</strong> Exact sequence matches and numerical accounting formulas queried against the local reference corpus.
          </div>

          <div className="corpus-cards-stack">
            <div className="corpus-card">
              <h4>📖 Catalog Sequence Matches</h4>
              <p className="corpus-meta-text">Database: {level_3_corpus_evidence.corpus_name}</p>
              
              <div className="matches-list">
                {level_3_corpus_evidence.strong_sequence_matches.map((seq, sIdx) => (
                  <div key={sIdx} className="match-item">
                    <div className="match-seq font-mono">{seq.sequence}</div>
                    <div className="match-role"><strong>Role:</strong> {seq.syntactic_role}</div>
                    <div className="match-refs">
                      <strong>Parallel Tablets:</strong> {seq.tablet_references.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="corpus-card">
              <h4>⚖️ Metrological & Numerical System</h4>
              <div className="metrology-box">
                <div className="metro-row">
                  <span className="metro-label">Counting System:</span>
                  <span className="metro-val">{level_3_corpus_evidence.metrological_pattern.system_detected}</span>
                </div>
                <div className="metro-row">
                  <span className="metro-label">Punch Impressions Observed:</span>
                  <span className="metro-val">{level_3_corpus_evidence.metrological_pattern.numerical_tokens_observed}</span>
                </div>
                <div className="metro-row">
                  <span className="metro-label">Accounting Interpretation:</span>
                  <span className="metro-val">{level_3_corpus_evidence.metrological_pattern.interpretation}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Observed Image Metrics */}
      {activeTab === 'metrics' && (
        <div className="tab-content fade-in">
          <div className="level-disclaimer-card">
            <strong>LEVEL 1 — DIRECT MEASUREMENTS:</strong> Optical properties computed directly on the uploaded image raster.
          </div>

          <div className="metrics-grid-four">
            <div className="metric-box">
              <span className="metric-lbl">Image Dimensions</span>
              <span className="metric-num">{level_1_observed.image_quality.dimensions}</span>
              <span className="metric-sub">Aspect ratio: {level_1_observed.image_quality.aspect_ratio}</span>
            </div>
            <div className="metric-box">
              <span className="metric-lbl">Sharpness (Laplacian Var)</span>
              <span className="metric-num">{level_1_observed.image_quality.sharpness_laplacian_var}</span>
              <span className="metric-sub">{level_1_observed.image_quality.surface_visibility}</span>
            </div>
            <div className="metric-box">
              <span className="metric-lbl">Contrast Dynamics</span>
              <span className="metric-num">{level_1_observed.image_quality.enhanced_contrast_std}</span>
              <span className="metric-sub">Raw Std: {level_1_observed.image_quality.raw_contrast_std}</span>
            </div>
            <div className="metric-box">
              <span className="metric-lbl">Surface Condition</span>
              <span className="metric-num">{level_1_observed.image_quality.damage_level}</span>
              <span className="metric-sub">Quality index: {level_1_observed.image_quality.quality_score * 100}%</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Report Export */}
      {activeTab === 'report' && (
        <div className="tab-content fade-in">
          <div className="report-container">
            <div className="report-action-bar">
              <h4>Comprehensive Computational Epigraphy Report</h4>
              <button className="btn-primary copy-btn" onClick={handleCopyReport}>
                {copiedReport ? '✓ Copied Markdown to Clipboard' : '📋 Copy Markdown Report'}
              </button>
            </div>
            <pre className="markdown-preview-box">
              {result.research_report_markdown}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsDashboard;
