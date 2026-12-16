import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Layers3, X } from 'lucide-react';

export default function ServiceModal({ service, onClose, onHireService, onSelectTool }) {
  useEffect(() => {
    if (!service) return undefined;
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
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="detail-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="detail-modal-head">
          <div>
            <span className="eyebrow">SERVICE SPECIFICATION · {service.num}</span>
            <h3 id="service-modal-title">{service.title}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close service details"
          >
            <X size={18} />
          </button>
        </div>

        <p className="detail-modal-desc">{service.desc}</p>

        <div className="detail-meta-grid">
          <div className="detail-meta-box">
            <span><Clock size={13} /> Typical Engagement</span>
            <strong>{service.typicalDuration}</strong>
          </div>
          <div className="detail-meta-box">
            <span><Layers3 size={13} /> Core Deliverable</span>
            <strong>{service.deliverable}</strong>
          </div>
        </div>

        <div className="detail-section">
          <h4>Ideal For</h4>
          <p>{service.idealFor}</p>
        </div>

        <div className="detail-section">
          <h4>Implementation Scope &amp; Deliverables</h4>
          <ul className="detail-checklist">
            {service.checklist.map((item) => (
              <li key={item}>
                <CheckCircle2 size={15} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="detail-section">
          <h4>Core Tooling (Click any tool for details)</h4>
          <div className="tool-tags tool-tags-interactive">
            {service.tools.map((tool) => (
              <button
                key={tool}
                type="button"
                className="tool-chip-btn"
                onClick={() => {
                  if (onSelectTool) {
                    onClose();
                    onSelectTool(tool);
                  }
                }}
              >
                {tool}
              </button>
            ))}
          </div>
        </div>

        <div className="detail-modal-foot">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onHireService(service.title);
              onClose();
            }}
          >
            Hire for {service.title} <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
