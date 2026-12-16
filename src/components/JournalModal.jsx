import React, { useEffect } from 'react';
import { BookOpen, CheckCircle2, X } from 'lucide-react';

export default function JournalModal({ entry, onClose }) {
  useEffect(() => {
    if (!entry) return undefined;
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
  }, [entry, onClose]);

  if (!entry) return null;

  return (
    <div
      className="detail-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="journal-modal-title"
      onClick={onClose}
    >
      <div className="detail-modal detail-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="detail-modal-head">
          <div>
            <div className="task-modal-badges">
              <span className="eyebrow">{entry.category} · {entry.readTime}</span>
              <span className="track-badge">{entry.track}</span>
            </div>
            <h3 id="journal-modal-title">{entry.title}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close journal article"
          >
            <X size={18} />
          </button>
        </div>

        <p className="detail-modal-desc">{entry.summary}</p>

        <div className="detail-section">
          <h4><BookOpen size={13} /> Engineering Notes</h4>
          <div className="journal-paragraphs">
            {entry.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h4>Key Takeaways</h4>
          <ul className="detail-checklist">
            {entry.takeaways.map((point) => (
              <li key={point}>
                <CheckCircle2 size={14} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="detail-modal-foot">
          <button type="button" className="btn-primary" onClick={onClose}>
            Close Article
          </button>
        </div>
      </div>
    </div>
  );
}
