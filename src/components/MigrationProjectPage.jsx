import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Cloud,
  Copy,
  FileCode2,
  FolderTree,
  GitBranch,
  Layers,
  Pause,
  Play,
  Search,
  Server,
  ShieldCheck,
  Terminal,
  Wrench
} from 'lucide-react';
import {
  cicdPipelineStages,
  cicdWorkflowYaml,
  migrationChallenges,
  migrationFinalResults,
  migrationInventoryMetrics,
  migrationInventoryServers,
  migrationOverview,
  migrationPhases,
  migrationStrategies,
  terraformCodeFiles,
  terraformProjectTree
} from '../content/azureMigrationData';
import {
  OnPremArchitectureDiagram,
  TargetAzureArchitectureDiagram
} from './MigrationArchitectureDiagrams';
import ArchitectureVisual from './ArchitectureVisual';

const sectionJumpLinks = [
  { id: 'mig-overview', label: '01 Overview' },
  { id: 'mig-onprem', label: '02 On-Prem Arch' },
  { id: 'mig-azure', label: '03 Target Azure' },
  { id: 'mig-process', label: '04 Migration Phases' },
  { id: 'mig-strategy', label: '05 Strategy' },
  { id: 'mig-terraform', label: '06 Terraform' },
  { id: 'mig-cicd', label: '07 CI/CD Pipeline' },
  { id: 'mig-inventory', label: '08 Inventory (20)' },
  { id: 'mig-challenges', label: '09 Challenges' },
  { id: 'mig-results', label: '10 Final Results' }
];

export default function MigrationProjectPage({ project, onBack, onSelectTool }) {
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const [autoPlayPhases, setAutoPlayPhases] = useState(false);
  const [activeTfTab, setActiveTfTab] = useState(terraformCodeFiles[0].id);
  const [copiedId, setCopiedId] = useState('');
  const [waveFilter, setWaveFilter] = useState('All');
  const [osFilter, setOsFilter] = useState('All');
  const [serverSearch, setServerSearch] = useState('');

  useEffect(() => {
    if (!autoPlayPhases) return undefined;
    const timer = setInterval(() => {
      setActivePhaseIdx((prev) => (prev + 1) % migrationPhases.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [autoPlayPhases]);

  const activePhase = migrationPhases[activePhaseIdx];
  const activeTfFile =
    terraformCodeFiles.find((f) => f.id === activeTfTab) || terraformCodeFiles[0];

  const filteredServers = useMemo(() => {
    const q = serverSearch.trim().toLowerCase();
    return migrationInventoryServers.filter((srv) => {
      const waveOk = waveFilter === 'All' || srv.wave === waveFilter;
      const osOk = osFilter === 'All' || srv.os === osFilter;
      const searchOk =
        !q ||
        srv.id.toLowerCase().includes(q) ||
        srv.role.toLowerCase().includes(q) ||
        srv.env.toLowerCase().includes(q) ||
        srv.strategy.toLowerCase().includes(q) ||
        srv.target.toLowerCase().includes(q);
      return waveOk && osOk && searchOk;
    });
  }, [waveFilter, osFilter, serverSearch]);

  const inventoryBreakdowns = useMemo(() => {
    const total = migrationInventoryServers.length;
    const countBy = (fn) => migrationInventoryServers.filter(fn).length;

    return {
      fleet: [
        { label: 'Windows Servers', count: countBy((s) => s.os === 'Windows'), tone: 'cyan' },
        { label: 'Linux Servers', count: countBy((s) => s.os === 'Linux'), tone: 'blue' },
        { label: 'Production Fleet', count: countBy((s) => s.env === 'Production'), tone: 'emerald' },
        {
          label: 'Dev, QA & Testing',
          count: countBy((s) => ['Dev', 'QA', 'Testing'].includes(s.env)),
          tone: 'amber'
        }
      ],
      waves: [
        { label: 'Wave 1 · Identity & Files', count: countBy((s) => s.wave === 'Wave 1'), tone: 'cyan' },
        { label: 'Wave 2 · Dev, QA & Test', count: countBy((s) => s.wave === 'Wave 2'), tone: 'blue' },
        { label: 'Wave 3 · Prod Web & App', count: countBy((s) => s.wave === 'Wave 3'), tone: 'emerald' },
        { label: 'Wave 4 · Prod SQL & Ops', count: countBy((s) => s.wave === 'Wave 4'), tone: 'amber' }
      ],
      statuses: [
        { label: 'Migrated (Lab)', count: countBy((s) => s.status === 'Migrated (Lab)'), tone: 'emerald' },
        {
          label: 'Validated / Synced (Lab)',
          count: countBy((s) => s.status === 'Validated (Lab)' || s.status === 'Synced (Lab)'),
          tone: 'cyan'
        },
        { label: 'Cutover Ready', count: countBy((s) => s.status === 'Cutover Ready'), tone: 'blue' },
        { label: 'Consolidated to PaaS', count: countBy((s) => s.status === 'Consolidated'), tone: 'amber' }
      ],
      total
    };
  }, []);

  const handleCopyCode = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(''), 1800);
    } catch {
      setCopiedId('');
    }
  };

  const jumpToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!project) return null;

  return (
    <section
      className="section project-detail-page page-fade-in"
      aria-label={`${project.title} project details`}
    >
      <div className="detail-page-top">
        <button type="button" className="btn-secondary" onClick={onBack}>
          <ArrowLeft size={15} /> Back to All Projects
        </button>
        <span className="track-badge">{migrationOverview.projectLabel}</span>
      </div>

      <div className="detail-page-hero">
        <div className="eyebrow">{project.tag}</div>
        <h1>{migrationOverview.title}</h1>
        <p className="hero-lead">{migrationOverview.businessScenario}</p>
      </div>

      <div className="detail-diagram-card">
        <ArchitectureVisual
          type={project.diagramType}
          imageSrc={project.diagramImage}
          title={project.title}
        />
      </div>

      {/* Section Quick Jump Strip */}
      <div className="mig-jump-bar" role="navigation" aria-label="Migration sections">
        {sectionJumpLinks.map((item) => (
          <button
            key={item.id}
            type="button"
            className="filter-pill"
            onClick={() => jumpToSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Clickable Tools Used */}
      <div className="guide-card" style={{ marginTop: 18 }}>
        <div className="guide-head">
          <span className="guide-num"><Wrench size={14} /></span>
          <h3>Tools &amp; Services Used (Click any badge for detailed explanation)</h3>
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

      <div className="guide-sections">
        {/* 1. PROJECT OVERVIEW */}
        <article className="guide-card" id="mig-overview">
          <div className="guide-head">
            <span className="guide-num">01</span>
            <h3>Project Overview &amp; Migration Objectives</h3>
          </div>
          <p className="guide-lead">{migrationOverview.businessScenario}</p>

          <div className="guide-two-col">
            <div className="guide-subbox">
              <h4>Existing On-Premises Baseline</h4>
              <ul>
                {migrationOverview.existingHighlights.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
            <div className="guide-subbox">
              <h4>Target Cloud Migration Objectives</h4>
              <ul>
                {migrationOverview.objectives.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="guide-subbox mig-outcomes-box">
            <h4>Expected Cloud Outcomes</h4>
            <ul className="detail-checklist">
              {migrationOverview.expectedOutcomes.map((outcome) => (
                <li key={outcome}>
                  <CheckCircle2 size={14} />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="guide-note">
            <ShieldCheck size={15} />
            <span>
              <strong>Portfolio Lab Note:</strong> This project documents a simulated enterprise
              20-server migration lab blueprint for portfolio &amp; architectural demonstration—no
              real customer data or live production client metrics are claimed.
            </span>
          </div>
        </article>

        {/* 2. EXISTING ON-PREMISES ARCHITECTURE */}
        <article className="guide-card" id="mig-onprem">
          <div className="guide-head">
            <span className="guide-num">02</span>
            <h3>Existing On-Premises Architecture (20 Servers)</h3>
          </div>
          <p className="guide-lead">
            Before migrating to Azure, workloads ran on a VMware ESXi cluster behind a Cisco
            perimeter firewall and core switch using VLAN segmentation (`192.168.x.x`).
          </p>
          <OnPremArchitectureDiagram />
        </article>

        {/* 3. TARGET AZURE ARCHITECTURE */}
        <article className="guide-card" id="mig-azure">
          <div className="guide-head">
            <span className="guide-num">03</span>
            <h3>Target Microsoft Azure Hub-Spoke Architecture</h3>
          </div>
          <p className="guide-lead">
            Target infrastructure isolates shared security/connectivity inside the Hub VNet (`10.0.0.0/16`)
            from Dev (`10.1.0.0/16`) and Production (`10.2.0.0/16`) Spokes, backed by Microsoft Entra ID,
            Azure Key Vault, Azure Backup, and Azure Monitor.
          </p>
          <TargetAzureArchitectureDiagram />
        </article>

        {/* 4. MIGRATION PROCESS (10 PHASES ANIMATED WORKFLOW) */}
        <article className="guide-card" id="mig-process">
          <div className="guide-head mig-head-between">
            <div className="mig-head-title">
              <span className="guide-num">04</span>
              <h3>10-Phase Migration Workflow (Interactive)</h3>
            </div>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setAutoPlayPhases((prev) => !prev)}
            >
              {autoPlayPhases ? <Pause size={13} /> : <Play size={13} />}
              <span>{autoPlayPhases ? 'Pause Walkthrough' : 'Animate Workflow'}</span>
            </button>
          </div>

          <div className="mig-phases-strip" role="tablist" aria-label="Migration phases">
            {migrationPhases.map((p, idx) => (
              <button
                key={p.phase}
                type="button"
                role="tab"
                aria-selected={activePhaseIdx === idx}
                className={`mig-phase-pill ${activePhaseIdx === idx ? 'is-active' : ''}`}
                onClick={() => {
                  setAutoPlayPhases(false);
                  setActivePhaseIdx(idx);
                }}
              >
                <small>{p.phase}</small>
                <span>{p.title}</span>
              </button>
            ))}
          </div>

          <div className="mig-phase-detail" aria-live="polite">
            <div className="mig-phase-detail-top">
              <div>
                <span className="eyebrow">{activePhase.phase}</span>
                <h4>{activePhase.title}</h4>
              </div>
              <div className="tool-tags" style={{ margin: 0 }}>
                {activePhase.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <p>{activePhase.summary}</p>
            <ul className="detail-checklist">
              {activePhase.actions.map((act) => (
                <li key={act}>
                  <CheckCircle2 size={14} />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
            <div className="guide-note">
              <Layers size={14} />
              <span>
                <strong>Phase Gate Deliverable:</strong> {activePhase.deliverable}
              </span>
            </div>
          </div>
        </article>

        {/* 5. MIGRATION STRATEGY */}
        <article className="guide-card" id="mig-strategy">
          <div className="guide-head">
            <span className="guide-num">05</span>
            <h3>Migration Strategy (6Rs, Waves, Downtime &amp; Rollback)</h3>
          </div>
          <div className="mig-strategy-grid">
            {migrationStrategies.map((st) => (
              <div className="guide-subbox" key={st.title}>
                <div className="mig-card-meta">
                  <strong>{st.title}</strong>
                  <span className="track-badge">{st.badge}</span>
                </div>
                <p className="mig-card-desc">{st.desc}</p>
                <p className="mig-card-foot">Applied to: {st.usedFor}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 6. TERRAFORM IMPLEMENTATION */}
        <article className="guide-card" id="mig-terraform">
          <div className="guide-head">
            <span className="guide-num">06</span>
            <h3>Terraform Infrastructure as Code Implementation</h3>
          </div>
          <p className="guide-lead">
            Target VNets, Subnets, NSGs, VNet Peering, Azure Bastion, Private VMs, and Azure Monitor
            are modularized into reusable HCL directories across Dev, QA, and Production.
          </p>

          <div className="guide-tree-box">
            <div className="guide-tree-title">
              <FolderTree size={14} /> Project Folder Structure
            </div>
            <pre>{terraformProjectTree}</pre>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Select Terraform module file">
            {terraformCodeFiles.map((tf) => (
              <button
                key={tf.id}
                type="button"
                role="tab"
                aria-selected={activeTfTab === tf.id}
                className={`filter-pill ${activeTfTab === tf.id ? 'is-active' : ''}`}
                onClick={() => setActiveTfTab(tf.id)}
              >
                {tf.label}
              </button>
            ))}
          </div>

          <div className="snippet-box" style={{ marginTop: 4 }}>
            <div className="snippet-bar">
              <span><FileCode2 size={12} /> {activeTfFile.filename}</span>
              <button
                type="button"
                onClick={() => handleCopyCode(activeTfFile.id, activeTfFile.code)}
              >
                {copiedId === activeTfFile.id ? (
                  <><Check size={12} /> Copied</>
                ) : (
                  <><Copy size={12} /> Copy HCL</>
                )}
              </button>
            </div>
            <pre>
              <code>{activeTfFile.code}</code>
            </pre>
          </div>
        </article>

        {/* 7. CI/CD PIPELINE */}
        <article className="guide-card" id="mig-cicd">
          <div className="guide-head">
            <span className="guide-num">07</span>
            <h3>GitHub Actions CI/CD &amp; Security Pipeline</h3>
          </div>
          <p className="guide-lead">
            Infrastructure changes pass automated formatting, validation, `tfsec` + `Checkov`
            scanning, and a Manual Approval Gate before Production apply.
          </p>

          <div className="mig-cicd-track">
            {cicdPipelineStages.map((stage, i) => (
              <React.Fragment key={stage.step}>
                <div className="mig-cicd-stage">
                  <span className="eyebrow">{stage.step}</span>
                  <strong>{stage.name}</strong>
                  <small>{stage.detail}</small>
                </div>
                {i < cicdPipelineStages.length - 1 && (
                  <ArrowRight className="mig-cicd-arrow" size={14} aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="snippet-box">
            <div className="snippet-bar">
              <span><GitBranch size={12} /> .github/workflows/azure-migration-terraform.yml</span>
              <button
                type="button"
                onClick={() => handleCopyCode('cicd-yaml', cicdWorkflowYaml)}
              >
                {copiedId === 'cicd-yaml' ? (
                  <><Check size={12} /> Copied</>
                ) : (
                  <><Copy size={12} /> Copy YAML</>
                )}
              </button>
            </div>
            <pre>
              <code>{cicdWorkflowYaml}</code>
            </pre>
          </div>
        </article>

        {/* 8. MIGRATION INVENTORY DASHBOARD */}
        <article className="guide-card" id="mig-inventory">
          <div className="guide-head mig-head-between">
            <div className="mig-head-title">
              <span className="guide-num">08</span>
              <h3>20-Server Migration Inventory Dashboard</h3>
            </div>
            <span className="track-badge">Sample / Demo Data · Portfolio Lab</span>
          </div>

          <div className="mig-kpi-grid">
            {migrationInventoryMetrics.map((m) => (
              <div className="mig-kpi-card" key={m.label}>
                <span>{m.label}</span>
                <strong>{m.value}</strong>
                <small>{m.note}</small>
              </div>
            ))}
          </div>

          <div className="mig-visual-grid" aria-label="Migration inventory visual breakdown">
            {[
              { title: 'OS & Environment Distribution', items: inventoryBreakdowns.fleet },
              { title: 'Migration Waves (20 Servers)', items: inventoryBreakdowns.waves },
              { title: 'Migration Status (Demo Lab)', items: inventoryBreakdowns.statuses }
            ].map((group) => (
              <div className="mig-visual-card" key={group.title}>
                <h4>{group.title}</h4>
                <div className="mig-bar-list">
                  {group.items.map((item) => {
                    const pct = Math.round((item.count / inventoryBreakdowns.total) * 100);
                    return (
                      <div className="mig-bar-row" key={item.label}>
                        <div className="mig-bar-meta">
                          <span>{item.label}</span>
                          <strong>{item.count} / {inventoryBreakdowns.total}</strong>
                        </div>
                        <div className="mig-bar-track" aria-hidden="true">
                          <div
                            className={`mig-bar-fill tone-${item.tone}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mig-inventory-controls">
            <div className="filter-pills" role="tablist" aria-label="Filter inventory by wave">
              {['All', 'Wave 1', 'Wave 2', 'Wave 3', 'Wave 4'].map((w) => (
                <button
                  key={w}
                  type="button"
                  role="tab"
                  aria-selected={waveFilter === w}
                  className={`filter-pill ${waveFilter === w ? 'is-active' : ''}`}
                  onClick={() => setWaveFilter(w)}
                >
                  {w}
                </button>
              ))}
            </div>

            <div className="mig-right-filters">
              <div className="filter-pills" role="group" aria-label="Filter by operating system">
                {['All', 'Windows', 'Linux'].map((os) => (
                  <button
                    key={os}
                    type="button"
                    className={`filter-pill ${osFilter === os ? 'is-active' : ''}`}
                    onClick={() => setOsFilter(os)}
                  >
                    {os === 'All' ? 'All OS' : os}
                  </button>
                ))}
              </div>
              <label className="mig-search-box">
                <Search size={14} />
                <input
                  type="search"
                  aria-label="Search 20-server migration inventory"
                  placeholder="Filter server ID, role, or target..."
                  value={serverSearch}
                  onChange={(e) => setServerSearch(e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr>
                  <th>Server ID</th>
                  <th>Role</th>
                  <th>OS</th>
                  <th>Env</th>
                  <th>Wave</th>
                  <th>Strategy</th>
                  <th>Status (Demo)</th>
                  <th>Azure Target</th>
                </tr>
              </thead>
              <tbody>
                {filteredServers.map((srv) => (
                  <tr key={srv.id}>
                    <td><strong>{srv.id}</strong></td>
                    <td>{srv.role}</td>
                    <td>{srv.os}</td>
                    <td>{srv.env}</td>
                    <td>{srv.wave}</td>
                    <td>{srv.strategy}</td>
                    <td>{srv.status}</td>
                    <td>{srv.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="guide-disclaimer">
            Showing {filteredServers.length} of {migrationInventoryServers.length} servers
            (Sample / Demo inventory modeled for Portfolio Lab simulation).
          </p>
        </article>

        {/* 9. CHALLENGES AND SOLUTIONS */}
        <article className="guide-card" id="mig-challenges">
          <div className="guide-head">
            <span className="guide-num">09</span>
            <h3>Migration Challenges &amp; Engineering Solutions</h3>
          </div>
          <div className="mig-strategy-grid">
            {migrationChallenges.map((ch) => (
              <div className="guide-subbox" key={ch.title}>
                <h4><AlertTriangle size={13} className="warn-icon" /> {ch.title}</h4>
                <p className="mig-card-desc"><strong>Challenge:</strong> {ch.problem}</p>
                <p className="mig-card-foot"><strong>Solution:</strong> {ch.solution}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 10. FINAL RESULTS */}
        <article className="guide-card" id="mig-results">
          <div className="guide-head mig-head-between">
            <div className="mig-head-title">
              <span className="guide-num">10</span>
              <h3>Final Results (Simulated Enterprise Migration Lab)</h3>
            </div>
            <span className="track-badge">Simulated Lab Outcomes</span>
          </div>

          <div className="benefits-grid">
            {migrationFinalResults.map((res) => (
              <div className="benefit-pill-card" key={res.title}>
                <CheckCircle2 size={15} />
                <div>
                  <strong style={{ display: 'block', marginBottom: 3 }}>{res.title}</strong>
                  <span style={{ fontSize: '12.5px', color: '#c4e8da' }}>{res.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
