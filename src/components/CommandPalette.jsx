import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Copy,
  Github,
  Layers,
  Linkedin,
  Mail,
  Play,
  Search,
  Terminal,
  X
} from 'lucide-react';
import { SITE_CONFIG, tasks } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onRunPipeline,
  onCopyEmail,
  onSelectTask
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const baseActions = [
    {
      id: 'hire-project',
      label: 'Hire for a Project',
      group: 'Page',
      icon: Briefcase,
      run: () => onNavigate('#hire')
    },
    {
      id: 'nav-services',
      label: 'Services',
      group: 'Page',
      icon: ArrowRight,
      run: () => onNavigate('#services')
    },
    {
      id: 'nav-tasks',
      label: 'Practical DevOps Tasks',
      group: 'Page',
      icon: Terminal,
      run: () => onNavigate('#tasks')
    },
    {
      id: 'nav-projects',
      label: 'Projects & Architecture',
      group: 'Page',
      icon: Layers,
      run: () => onNavigate('#projects')
    },
    {
      id: 'nav-experience',
      label: 'Experience & Tech Stack',
      group: 'Page',
      icon: ArrowRight,
      run: () => onNavigate('#experience')
    },
    {
      id: 'nav-journal',
      label: 'Technical Journal',
      group: 'Page',
      icon: BookOpen,
      run: () => onNavigate('#journal')
    },
    {
      id: 'nav-contact',
      label: 'Direct Contact (Phone & Email)',
      group: 'Page',
      icon: Mail,
      run: () => onNavigate('#contact')
    },
    {
      id: 'run-sim',
      label: 'Simulate Production CI/CD Pipeline',
      group: 'Console',
      icon: Play,
      run: () => {
        onNavigate('#home');
        onRunPipeline();
      }
    },
    {
      id: 'copy-email',
      label: `Copy Contact Email (${SITE_CONFIG.email})`,
      group: 'Contact',
      icon: Copy,
      run: () => onCopyEmail()
    },
    {
      id: 'open-github',
      label: 'Open GitHub Profile',
      group: 'Social',
      icon: Github,
      run: () => window.open(SITE_CONFIG.githubUrl, '_blank', 'noopener,noreferrer')
    },
    {
      id: 'open-linkedin',
      label: 'Open LinkedIn Profile',
      group: 'Social',
      icon: Linkedin,
      run: () => window.open(SITE_CONFIG.linkedinUrl, '_blank', 'noopener,noreferrer')
    }
  ];

  const taskActions = tasks.map((t) => ({
    id: `task-${t.id}`,
    label: t.title,
    group: `Task · ${t.category}`,
    icon: Terminal,
    run: () => onSelectTask(t)
  }));

  const allActions = [...baseActions, ...taskActions];
  const q = query.trim().toLowerCase();
  const filtered = allActions.filter((item) =>
    `${item.label} ${item.group}`.toLowerCase().includes(q)
  );

  return (
    <div
      className="palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <div className="palette-modal" onClick={(e) => e.stopPropagation()}>
        <div className="palette-search">
          <Search size={16} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages or DevOps tasks..."
          />
          <button
            type="button"
            className="palette-close"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={16} />
          </button>
        </div>

        <div className="palette-list">
          {filtered.length === 0 ? (
            <div className="palette-empty">No matching pages or tasks found.</div>
          ) : (
            filtered.slice(0, 14).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="palette-item"
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                >
                  <Icon size={15} />
                  <span className="palette-item-label">{item.label}</span>
                  <span className="palette-item-group">{item.group}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
