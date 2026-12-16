import React, { useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Sparkles,
  Wrench,
  X
} from 'lucide-react';

export default function ToolDetailModal({ tool, onClose, onExploreTasks }) {
  useEffect(() => {
    if (!tool) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [tool, onClose]);

  if (!tool) return null;

  return (
    <div
      className="detail-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-modal-title"
      onClick={onClose}
    >
      <div className="detail-modal detail-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="detail-modal-head">
          <div>
            <div className="task-modal-badges">
              <span className="eyebrow">{tool.category}</span>
              <span className="track-badge">{tool.track}</span>
            </div>
            <h3 id="tool-modal-title">{tool.name}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close tool details"
          >
            <X size={18} />
          </button>
        </div>

        <p className="detail-modal-desc">{tool.summary}</p>

        {tool.howItWorks && (
          <div className="detail-section">
            <h4><Layers size={13} /> How It Works in Real Projects</h4>
            <div className="guide-example-box">
              <p style={{ margin: 0, fontSize: '13.5px', color: '#d6e6fa' }}>{tool.howItWorks}</p>
            </div>
          </div>
        )}

        <div className="detail-section">
          <h4><Sparkles size={13} /> Key Engineering Benefits</h4>
          <div className="benefits-grid">
            {tool.benefits.map((benefit) => (
              <div className="benefit-pill-card" key={benefit}>
                <CheckCircle2 size={15} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h4><Wrench size={13} /> Practical Use Cases</h4>
          <ul className="detail-checklist">
            {tool.useCases.map((uc) => (
              <li key={uc}>
                <CheckCircle2 size={14} />
                <span>{uc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="detail-modal-foot">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onExploreTasks(tool.searchKeyword);
              onClose();
            }}
          >
            Explore Related Tasks <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
