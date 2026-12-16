import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FolderTree,
  GitBranch,
  Info,
  Layers,
  Network,
  ShieldCheck,
  Terminal,
  Workflow,
  Wrench
} from 'lucide-react';
import ArchitectureVisual from './ArchitectureVisual';

export default function ProjectDetailPage({ project, onBack, onSelectTool }) {
  if (!project) return null;

  const g = project.detailedGuide;

  return (
    <section
      className="section project-detail-page page-fade-in"
      aria-label={`${project.title} project details`}
    >
      <div className="detail-page-top">
        <button type="button" className="btn-secondary" onClick={onBack}>
          <ArrowLeft size={15} /> Back to All Projects
        </button>
        <span className="track-badge">{project.track}</span>
      </div>

      <div className="detail-page-hero">
        <div className="eyebrow">{project.tag}</div>
        <h1>{project.title}</h1>
        <p className="hero-lead">{project.summary}</p>
      </div>

      <div className="guide-card" style={{ marginTop: 22 }}>
        <div className="guide-head">
          <span className="guide-num"><Wrench size={14} /></span>
          <h3>Tools Used (Click any tool for detailed explanation)</h3>
        </div>
        <div className="tool-tags tool-tags-interactive">
          {project.stack.map((tech) => (
            <button
              key={tech}
              type="button"
              className="tool-chip-btn"
              onClick={() => onSelectTool && onSelectTool(tech)}
            >
              <span>{tech}</span>
              <ArrowUpRight size={12} />
            </button>
          ))}
        </div>
      </div>

      <div className="modal-diagram-wrap">
        <ArchitectureVisual
          type={project.diagramType}
          imageSrc={project.diagramImage}
          title={project.title}
        />
      </div>

      {g && (
        <div className="guide-sections">
          {/* 1. Project Overview */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">01</span>
              <h3>Project Overview</h3>
            </div>
            <p className="guide-purpose">{g.overview.purpose}</p>
            <div className="guide-example-box">
              <strong>{g.overview.exampleTitle}</strong>
              <ul className="detail-checklist">
                {g.overview.examplePoints.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={14} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2. Architecture Model & Request Flow */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">02</span>
              <h3>{g.architectureModel.title}</h3>
            </div>
            <p className="guide-purpose">{g.architectureModel.intro}</p>
            <div className="guide-layers-grid">
              {g.architectureModel.tiers.map((tier) => (
                <div className="guide-layer-box" key={tier.name}>
                  <strong>{tier.name}</strong>
                  <p>{tier.description}</p>
                  <span className="guide-layer-ex">Example: {tier.examples}</span>
                </div>
              ))}
            </div>
            <div className="guide-sub-label">Request Flow</div>
            <pre className="guide-ascii">
              <code>{g.architectureModel.requestFlowAscii}</code>
            </pre>
            <div className="guide-note">
              <Info size={15} />
              <span>{g.architectureModel.importantNote}</span>
            </div>
          </div>

          {/* 3. Core Architecture Concept */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">03</span>
              <h3><Network size={16} /> {g.coreConcept.title}</h3>
            </div>
            <p className="guide-purpose">{g.coreConcept.summary}</p>
            <div className="guide-roles-grid">
              {g.coreConcept.columns.map((col) => (
                <div className="guide-layer-box" key={col.name}>
                  <strong>{col.name}</strong>
                  <ul className="detail-checklist" style={{ marginTop: 8 }}>
                    {col.points.map((pt) => (
                      <li key={pt}>
                        <CheckCircle2 size={14} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="guide-flow-banner">
              <Layers size={15} />
              <span>{g.coreConcept.analogy}</span>
            </div>
          </div>

          {/* 4. Complete Project Architecture */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">04</span>
              <h3>Complete Project Architecture Flow</h3>
            </div>
            <pre className="guide-ascii">
              <code>{g.completeArchitecture.ascii}</code>
            </pre>
            <p className="guide-disclaimer">{g.completeArchitecture.disclaimer}</p>
          </div>

          {/* 5. Resource Groups / Component Design */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">05</span>
              <h3>{g.resourceGroups.title}</h3>
            </div>
            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    {g.resourceGroups.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {g.resourceGroups.rows.map((row, idx) => (
                    <tr key={`rg-${idx}`}>
                      {row.map((cell, cIdx) => (
                        <td key={`rg-${idx}-${cIdx}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="guide-note">
              <Info size={15} />
              <span>{g.resourceGroups.clarification}</span>
            </div>
          </div>

          {/* 6. Network / Subnet / Stage Tables */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">06</span>
              <h3>Detailed Network, Subnet &amp; Configuration Tables</h3>
            </div>
            <div className="guide-tables-stack">
              {g.networkTables.map((tbl) => (
                <div className="guide-table-block" key={tbl.title}>
                  <h4>{tbl.title}</h4>
                  <div className="guide-table-wrap">
                    <table className="guide-table">
                      <thead>
                        <tr>
                          {tbl.columns.map((col) => (
                            <th key={col}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((row, idx) => (
                          <tr key={`${tbl.title}-${idx}`}>
                            {row.map((cell, cIdx) => (
                              <td key={`${idx}-${cIdx}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {tbl.note && <p className="guide-disclaimer">{tbl.note}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* 7. Role of Azure Services & Tools */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">07</span>
              <h3>Role of Each Service &amp; Tool</h3>
            </div>
            <div className="guide-roles-grid">
              {g.serviceRoles.map((item) => (
                <div className="guide-role-item" key={item.name}>
                  <strong>{item.name}</strong>
                  <p>{item.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 8. Security Design */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">08</span>
              <h3><ShieldCheck size={16} /> Security Design</h3>
            </div>
            <div className="guide-layers-grid">
              {g.security.layers.map((sec) => (
                <div className="guide-layer-box" key={sec.tier}>
                  <strong>{sec.tier}</strong>
                  <ul className="detail-checklist" style={{ marginTop: 8 }}>
                    {sec.rules.map((rule) => (
                      <li key={rule}>
                        <CheckCircle2 size={14} />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="guide-sub-label">Traffic Security Flow</div>
            <pre className="guide-ascii">
              <code>{g.security.flowAscii}</code>
            </pre>
          </div>

          {/* 9. Structure, Execution Process & Reusable Modules */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">09</span>
              <h3><FolderTree size={16} /> Structure, Execution Process &amp; Reusable Modules</h3>
            </div>
            <p className="guide-purpose">{g.terraform.intro}</p>
            <pre className="guide-tree">
              <code>{g.terraform.folderTree}</code>
            </pre>

            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>File / Directory</th>
                    <th>Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {g.terraform.fileTable.map((row, idx) => (
                    <tr key={`ft-${idx}`}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="guide-sub-label">Execution Process</div>
            <pre className="guide-ascii">
              <code>{g.terraform.executionAscii}</code>
            </pre>

            <div className="guide-cmd-list">
              {g.terraform.commands.map((c) => (
                <div className="guide-cmd-row" key={c.cmd}>
                  <code><Terminal size={13} /> {c.cmd}</code>
                  <span>{c.desc}</span>
                </div>
              ))}
            </div>

            <div className="guide-example-box">
              <strong>Key Benefits of Modular Design</strong>
              <ul className="detail-checklist">
                {g.terraform.moduleBenefits.map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={14} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 10. Remote Backend / State & Artifact Persistence */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">10</span>
              <h3>{g.remoteBackend.title}</h3>
            </div>
            <p className="guide-purpose">{g.remoteBackend.summary}</p>
            <pre className="guide-ascii">
              <code>{g.remoteBackend.flowAscii}</code>
            </pre>
            <div className="guide-example-box">
              <strong>Benefits</strong>
              <ul className="detail-checklist">
                {g.remoteBackend.benefits.map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={14} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="guide-warn">
              <AlertTriangle size={15} />
              <span>{g.remoteBackend.warning}</span>
            </div>
          </div>

          {/* 11. CI/CD Pipeline Automation */}
          <div className="guide-card">
            <div className="guide-head">
              <span className="guide-num">11</span>
              <h3><GitBranch size={16} /> {g.cicd.title}</h3>
            </div>
            <p className="guide-purpose">{g.cicd.summary}</p>
            <pre className="guide-ascii">
              <code>{g.cicd.flowAscii}</code>
            </pre>
            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>Stage</th>
                    <th>Responsibility</th>
                  </tr>
                </thead>
                <tbody>
                  {g.cicd.stages.map((row, idx) => (
                    <tr key={`st-${idx}`}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="guide-note">
              <Workflow size={15} />
              <span>{g.cicd.authNote}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
