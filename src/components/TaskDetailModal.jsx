import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileCode2,
  Image as ImageIcon,
  Lightbulb,
  ListChecks,
  Terminal,
  Wrench,
  X
} from 'lucide-react';
import ArchitectureVisual from './ArchitectureVisual';

export default function TaskDetailModal({ task, onClose }) {
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    setCopiedKey(null);
    if (!task) return undefined;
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
  }, [task, onClose]);

  if (!task) return null;

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div
      className="detail-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-detail-title"
      onClick={onClose}
    >
      <div className="detail-modal detail-modal-xl" onClick={(e) => e.stopPropagation()}>
        <div className="detail-modal-head">
          <div>
            <div className="task-modal-badges">
              <span className="eyebrow">{task.category}</span>
              <span className="track-badge">{task.track}</span>
            </div>
            <h3 id="task-detail-title">{task.title}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close task details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="detail-meta-grid">
          <div className="detail-meta-box">
            <span>Objective</span>
            <strong>{task.objective}</strong>
          </div>
          <div className="detail-meta-box">
            <span>Real-World Use Case</span>
            <strong>{task.useCase}</strong>
          </div>
        </div>

        <div className="modal-diagram-wrap">
          <ArchitectureVisual type={task.architectureDiagramId} />
        </div>

        <div className="detail-section">
          <h4>Technologies Used</h4>
          <div className="tool-tags">
            {task.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <div className="detail-two-col">
          <div className="detail-section">
            <h4><ListChecks size={13} /> Prerequisites</h4>
            <ul className="detail-checklist">
              {task.prerequisites.map((req) => (
                <li key={req}>
                  <CheckCircle2 size={14} />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-section">
            <h4><Lightbulb size={13} /> Key Learnings</h4>
            <ul className="detail-checklist">
              {task.keyLearnings.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="detail-section">
          <h4>Step-by-Step Implementation</h4>
          <ol className="detail-steps-list">
            {task.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="detail-section">
          <div className="snippet-box">
            <div className="snippet-bar">
              <span><Terminal size={12} /> Commands &amp; Execution</span>
              <button
                type="button"
                onClick={() => copyText('commands', task.commands.join('\n'))}
              >
                {copiedKey === 'commands' ? (
                  <><Check size={12} /> Copied</>
                ) : (
                  <><Copy size={12} /> Copy Commands</>
                )}
              </button>
            </div>
            <pre>
              <code>{task.commands.join('\n')}</code>
            </pre>
          </div>
        </div>

        {task.configFiles.map((file, idx) => (
          <div className="detail-section" key={file.filename}>
            <div className="snippet-box">
              <div className="snippet-bar">
                <span><FileCode2 size={12} /> {file.filename} ({file.language})</span>
                <button
                  type="button"
                  onClick={() => copyText(`cfg-${idx}`, file.content)}
                >
                  {copiedKey === `cfg-${idx}` ? (
                    <><Check size={12} /> Copied</>
                  ) : (
                    <><Copy size={12} /> Copy File</>
                  )}
                </button>
              </div>
              <pre>
                <code>{file.content}</code>
              </pre>
            </div>
          </div>
        ))}

        <div className="detail-two-col">
          <div className="detail-section">
            <h4><Wrench size={13} /> Challenges Faced</h4>
            <p>{task.challenges}</p>
          </div>
          <div className="detail-section">
            <h4><Code2 size={13} /> Solution</h4>
            <p>{task.solution}</p>
          </div>
        </div>

        <div className="detail-section">
          <h4><AlertTriangle size={13} /> Troubleshooting Notes</h4>
          <ul className="detail-checklist">
            {task.troubleshooting.map((note) => (
              <li key={note}>
                <AlertTriangle size={14} className="warn-icon" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="detail-two-col">
          <div className="detail-section">
            <h4>Final Result</h4>
            <p>{task.finalResult}</p>
          </div>
          <div className="detail-section">
            <h4><ImageIcon size={13} /> Verification &amp; Screenshots</h4>
            <ul className="detail-checklist">
              {task.screenshots.map((shot) => (
                <li key={shot}>
                  <ImageIcon size={14} />
                  <span>{shot}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="detail-modal-foot">
          <button type="button" className="btn-primary" onClick={onClose}>
            Done Viewing
          </button>
        </div>
      </div>
    </div>
  );
}
