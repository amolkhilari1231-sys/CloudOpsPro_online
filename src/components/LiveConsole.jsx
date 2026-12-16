import React, { useEffect, useState } from 'react';
import { Check, Copy, Play, RotateCw, Terminal } from 'lucide-react';
import { consoleTabs } from '../data/portfolioData';

export default function LiveConsole({ activeTabId, onSelectTab, runSignal }) {
  const [visibleLines, setVisibleLines] = useState(8);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeTab = consoleTabs.find((t) => t.id === activeTabId) || consoleTabs[0];

  useEffect(() => {
    setIsRunning(true);
    setVisibleLines(1);
    const total = activeTab.logs.length;
    let current = 1;

    const timer = setInterval(() => {
      current += 1;
      setVisibleLines(current);
      if (current >= total) {
        clearInterval(timer);
        setIsRunning(false);
      }
    }, 180);

    return () => clearInterval(timer);
  }, [activeTabId, runSignal, activeTab.logs.length]);

  const handleRerun = () => {
    onSelectTab(activeTab.id, true);
  };

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const progressPct = Math.round((visibleLines / activeTab.logs.length) * 100);

  return (
    <div className="console-card" aria-label="Interactive DevOps deployment console">
      <div className="console-topbar">
        <div className="console-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="console-path">
          <Terminal size={13} />
          <span>{activeTab.filename}</span>
        </div>
        <div className="console-actions">
          <button
            type="button"
            className="console-icon-btn"
            onClick={handleCopyCommand}
            title="Copy command"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            type="button"
            className="console-run-btn"
            onClick={handleRerun}
            title="Simulate execution"
          >
            {isRunning ? <RotateCw size={13} className="spin" /> : <Play size={13} />}
            <span>{isRunning ? 'Running' : 'Simulate'}</span>
          </button>
        </div>
      </div>

      <div className="console-tabs" role="tablist" aria-label="Console environments">
        {consoleTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === activeTab.id}
            className={`console-tab ${tab.id === activeTab.id ? 'is-active' : ''}`}
            onClick={() => onSelectTab(tab.id, false)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="console-progress" aria-hidden="true">
        <div className="console-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="console-body">
        {activeTab.logs.slice(0, visibleLines).map((line, index) => (
          <div key={`${activeTab.id}-${index}`} className={`log-line log-${line.type}`}>
            <span className="log-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="log-text">{line.text}</span>
          </div>
        ))}
      </div>

      <div className="console-footer">
        <div className="console-status">
          <span className={`status-dot ${isRunning ? 'is-busy' : 'is-ready'}`} />
          <span>
            {isRunning ? 'executing stage...' : activeTab.summary}
          </span>
        </div>
        <span className="console-duration">{isRunning ? '...' : activeTab.duration}</span>
      </div>
    </div>
  );
}
