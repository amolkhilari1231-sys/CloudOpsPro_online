import React from 'react';
import { CheckCircle2, Clock, FolderGit2, Layers3, Search } from 'lucide-react';

export default function ProjectsDashboard({
  projects,
  statusFilter,
  onStatusChange,
  domainFilter,
  onDomainChange,
  searchQuery,
  onSearchChange,
  filteredCount
}) {
  const totalCount = projects.length;
  const completedCount = projects.filter((p) => p.status === 'Completed').length;
  const studyCount = totalCount - completedCount;
  const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const domains = ['All Domains', ...new Set(projects.map((p) => p.domain).filter(Boolean))];

  return (
    <div className="proj-dash" aria-label="Projects completion dashboard">
      <div className="proj-dash-head">
        <div>
          <span className="eyebrow">PORTFOLIO PROGRESS &amp; COMPLETION TRACKER</span>
          <h3>
            {completedCount} of {totalCount} Cloud &amp; DevOps Projects Completed ({completionPct}%)
          </h3>
        </div>
        <span className="track-badge">
          Labs, Reference Builds &amp; Active R&amp;D
        </span>
      </div>

      <div
        className="proj-progress-track"
        role="progressbar"
        aria-valuenow={completionPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Project completion percentage"
      >
        <div className="proj-progress-fill" style={{ width: `${completionPct}%` }} />
      </div>

      <div className="proj-dash-kpis">
        <div className="proj-kpi-box">
          <FolderGit2 size={16} />
          <div>
            <span>Total Projects</span>
            <strong>{totalCount}</strong>
          </div>
        </div>

        <div className="proj-kpi-box is-green">
          <CheckCircle2 size={16} />
          <div>
            <span>Completed Builds &amp; Labs</span>
            <strong>{completedCount}</strong>
          </div>
        </div>

        <div className="proj-kpi-box is-amber">
          <Clock size={16} />
          <div>
            <span>Active Study / R&amp;D</span>
            <strong>{studyCount}</strong>
          </div>
        </div>

        <div className="proj-kpi-box">
          <Layers3 size={16} />
          <div>
            <span>Domains Covered</span>
            <strong>{domains.length - 1}</strong>
          </div>
        </div>
      </div>

      <div className="proj-dash-controls">
        <div className="filter-pills" role="tablist" aria-label="Filter projects by completion status">
          {[
            { id: 'All', label: `All (${totalCount})` },
            { id: 'Completed', label: `Completed (${completedCount})` },
            { id: 'Active Study', label: `Active Study (${studyCount})` }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.id}
              className={`filter-pill ${statusFilter === tab.id ? 'is-active' : ''}`}
              onClick={() => onStatusChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <label className="mig-search-box">
          <Search size={14} />
          <input
            type="search"
            aria-label="Search portfolio projects and skills"
            placeholder="Search projects, tools, FinOps, Backup..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>
      </div>

      <div className="filter-pills" role="tablist" aria-label="Filter projects by domain">
        {domains.map((dom) => (
          <button
            key={dom}
            type="button"
            role="tab"
            aria-selected={domainFilter === dom}
            className={`filter-pill ${domainFilter === dom ? 'is-active' : ''}`}
            onClick={() => onDomainChange(dom)}
          >
            {dom}
          </button>
        ))}
      </div>

      <p className="proj-dash-meta">
        Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong> documented
        architectures &amp; labs.
      </p>
    </div>
  );
}
