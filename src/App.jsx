import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Cloud,
  Container,
  Copy,
  Cpu,
  Eye,
  FolderGit2,
  GitBranch,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Network,
  Phone,
  Search,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  X
} from 'lucide-react';
import ArchitectureVisual from './components/ArchitectureVisual';
import CommandPalette from './components/CommandPalette';
import ServiceModal from './components/ServiceModal';
import ProjectDetailPage from './components/ProjectDetailPage';
import MigrationProjectPage from './components/MigrationProjectPage';
import HeroImageSlider from './components/HeroImageSlider';
import ProjectsDashboard from './components/ProjectsDashboard';
import TaskDetailModal from './components/TaskDetailModal';
import JournalModal from './components/JournalModal';
import ToolDetailModal from './components/ToolDetailModal';
import {
  engineeringStandards,
  findTool,
  journalEntries,
  PROFILE,
  projects,
  services,
  SITE_CONFIG,
  taskCategories,
  tasks,
  techCategories,
  techStack,
  tools,
  workflowPhases
} from './data/portfolioData';

const serviceIconMap = {
  'azure-landing-zone': Cloud,
  'terraform-iac': Layers3,
  'cicd-pipelines': GitBranch,
  devsecops: ShieldCheck,
  'docker-vm': Container,
  'sysadmin-ops': Server
};

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' }
];

const diagramTabs = [
  {
    id: 'landing-zone',
    label: 'Three-Tier Landing Zone',
    imageSrc: '/diagrams/arch-three-tier-landing-zone.jpg',
    caption:
      'Azure Front Door / App Gateway WAF -> Hub VNet (Firewall, Bastion, NAT Gateway) -> Peered Spoke VNet (Web, App, Database) -> Private Endpoints.'
  },
  {
    id: 'pipeline',
    label: 'Terraform IaC Workflow',
    imageSrc: '/diagrams/arch-terraform-iac-workflow.jpg',
    caption:
      'Workstation -> Git Repo -> PR Validation (fmt, validate, TFLint, tfsec, plan) -> Approval Gate -> Terraform Apply across Azure RGs & 3-Tier VNet.'
  },
  {
    id: 'tf-modules',
    label: 'Terraform Modules Arch',
    imageSrc: '/diagrams/arch-terraform-modules.jpg',
    caption:
      'dev/test/prod .tfvars + Azure Storage State Locking -> 6 Reusable Modules (Networking, Security, Compute, Database, Monitoring, Governance) -> Shared Outputs -> Azure.'
  },
  {
    id: 'devsecops-ref',
    label: 'Azure DevSecOps Flow',
    imageSrc: '/diagrams/arch-azure-devsecops-flow.jpg',
    caption:
      'Microsoft Entra ID MFA -> GitHub Advanced Security -> Azure Pipelines -> ACR -> Terraform -> AKS -> Key Vault -> Azure Policy & Monitor.'
  },
  {
    id: 'gh-actions',
    label: 'GitHub Actions CI/CD',
    imageSrc: '/diagrams/arch-github-actions-cicd.jpg',
    caption:
      'Git Push -> Reusable CI Workflows -> Parallel Lint/Test/Build/CodeQL+Trivy -> Artifacts & SBOM -> Passwordless OIDC Fan-Out (Staging -> Prod) -> Observability.'
  },
  {
    id: 'aks',
    label: 'End-to-End CI/CD & AKS',
    imageSrc: '/diagrams/arch-end-to-end-devops.jpg',
    caption:
      'Build -> Unit Tests -> SonarQube -> Snyk/Trivy -> Docker Build -> ACR -> Approval Gate -> AKS Deploy (Dev/Preprod/Prod) + Prometheus & Grafana.'
  },
  {
    id: 'azure-migration',
    label: 'On-Prem -> Azure Migration',
    imageSrc: '/diagrams/arch-onprem-azure-migration.jpg',
    caption:
      'Discover & Assess -> Plan & Design -> Prepare Azure -> Migrate (Azure Migrate / ASR / DMS) -> Hub-Spoke Landing Zone -> Operate & Monitor.'
  },
  {
    id: 'axion-telemetry',
    label: 'Axion Telemetry & NextOps',
    imageSrc: null,
    caption:
      'One-Click CD deploying React + Nginx dashboard (nextops-dashboard), FastAPI ingestion/query backend, and Azure PostgreSQL Flexible Server.'
  },
  {
    id: 'docker-vm',
    label: 'Docker + Nginx on Azure VM',
    imageSrc: null,
    caption:
      'Multi-stage Dockerfile tested in Docker Desktop and deployed onto an Azure Ubuntu Linux VM behind scoped NSG rules.'
  },
  {
    id: 'monitoring-platform',
    label: 'Monitoring & Alerting',
    imageSrc: '/diagrams/arch-monitoring-alerting.svg',
    caption:
      'Multi-VM Linux/Windows Fleet -> Prometheus (15s Scrape) & Azure Monitor -> Grafana CPU/RAM/Disk Dashboards & Critical Alerts.'
  },
  {
    id: 'finops-platform',
    label: 'Azure FinOps & Cost',
    imageSrc: '/diagrams/arch-finops-cost.svg',
    caption:
      'Tagged Resource Groups & Cost Management -> Python + Azure CLI Unused Resource Scanner -> Budget Alerts & Power BI Reports.'
  },
  {
    id: 'backup-dr',
    label: 'Backup & DR Vault',
    imageSrc: '/diagrams/arch-backup-dr.svg',
    caption:
      'Terraform Backup Policies -> Azure Recovery Services Vault (Soft Delete + GRS) -> PowerShell Isolated DR Restore Verification.'
  },
  {
    id: 'blue-green',
    label: 'Blue-Green Zero-Downtime',
    imageSrc: '/diagrams/arch-blue-green.svg',
    caption:
      'Azure DevOps Docker Build -> Helm Chart Release -> Kubernetes Ingress Switch from Blue (v1.0) to Health-Checked Green (v1.1).'
  },
  {
    id: 'governance-policy',
    label: 'Governance & Policy',
    imageSrc: '/diagrams/arch-governance-policy.svg',
    caption:
      'Entra ID RBAC + Terraform Policy Code -> Azure Policy Audit/Deny Guardrails -> PowerShell Compliance Scorecard.'
  },
  {
    id: 'gitops-argocd',
    label: 'GitOps Argo CD',
    imageSrc: '/diagrams/arch-gitops-argocd.svg',
    caption:
      'GitHub Single Source of Truth -> Argo CD Pull Reconciliation Loop (Auto-Sync & Drift Self-Heal) -> Kubernetes Cluster.'
  },
  {
    id: 'patch-mgmt',
    label: 'VM Patch Management',
    imageSrc: '/diagrams/arch-patch-management.svg',
    caption:
      'Azure Update Manager Assessment -> Staggered Dev/Prod Maintenance Windows -> PowerShell Pre/Post Checks & Patch Reports.'
  },
  {
    id: 'self-service',
    label: 'Self-Service DevOps IDP',
    imageSrc: '/diagrams/arch-self-service-idp.svg',
    caption:
      'React Self-Service Request Portal -> Python FastAPI Quota/SKU Validation -> Terraform Isolated State Provisioning & TTL Cleanup.'
  }
];

const timelines = ['Immediate', '2–4 Weeks', 'Flexible'];
const engagementModels = ['One-Time Project Setup', 'Architecture Review', 'Ongoing DevOps Support'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseRouteFromHash(rawHash) {
  const hash = (rawHash || '#home').replace(/^#/, '');
  if (!hash || hash === 'home' || hash === 'about') {
    return { page: 'home', projectId: null, taskId: null };
  }
  if (hash.startsWith('project/')) {
    const id = hash.slice('project/'.length);
    if (projects.some((p) => p.id === id)) {
      return { page: 'project-detail', projectId: id, taskId: null };
    }
    return { page: 'projects', projectId: null, taskId: null };
  }
  if (hash.startsWith('task/')) {
    const id = hash.slice('task/'.length);
    return { page: 'tasks', projectId: null, taskId: id };
  }
  const validPages = ['services', 'tasks', 'projects', 'experience', 'journal', 'contact', 'hire'];
  if (validPages.includes(hash)) {
    return { page: hash, projectId: null, taskId: null };
  }
  return { page: 'home', projectId: null, taskId: null };
}

export default function App() {
  const initialRoute = parseRouteFromHash(window.location.hash);
  const [activePage, setActivePage] = useState(initialRoute.page);
  const [activeProjectPageId, setActiveProjectPageId] = useState(initialRoute.projectId);

  const [taglineIdx, setTaglineIdx] = useState(0);
  const [typedLength, setTypedLength] = useState(PROFILE.typingTaglines[0].length);

  const [taskSearch, setTaskSearch] = useState('');
  const [activeTaskCategory, setActiveTaskCategory] = useState('All');
  const [selectedTaskModal, setSelectedTaskModal] = useState(() =>
    initialRoute.taskId ? tasks.find((t) => t.id === initialRoute.taskId) || null : null
  );

  const [activeDiagramId, setActiveDiagramId] = useState('landing-zone');
  const [projectStatusFilter, setProjectStatusFilter] = useState('All');
  const [projectDomainFilter, setProjectDomainFilter] = useState('All Domains');
  const [projectSearch, setProjectSearch] = useState('');
  const [selectedJournalModal, setSelectedJournalModal] = useState(null);
  const [selectedServiceModal, setSelectedServiceModal] = useState(null);
  const [selectedToolModal, setSelectedToolModal] = useState(null);

  const [activeTechCat, setActiveTechCat] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Simple Contact Page state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactErrors, setContactErrors] = useState({});
  const [contactSent, setContactSent] = useState(null);

  // Dedicated Hire for a Project Page state
  const [selectedService, setSelectedService] = useState(services[0].title);
  const [selectedEngagement, setSelectedEngagement] = useState(engagementModels[0]);
  const [selectedTimeline, setSelectedTimeline] = useState(timelines[0]);
  const [hireName, setHireName] = useState('');
  const [hireEmail, setHireEmail] = useState('');
  const [hireNotes, setHireNotes] = useState('');
  const [hireErrors, setHireErrors] = useState({});
  const [isHiringSubmitting, setIsHiringSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState(null);

  const [toastMsg, setToastMsg] = useState('');
  const hireNameRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const phrases = PROFILE.typingTaglines || [];
    if (phrases.length === 0) return undefined;
    const currentPhrase = phrases[taglineIdx % phrases.length];

    if (typedLength < currentPhrase.length) {
      const t = setTimeout(() => setTypedLength((len) => len + 1), 36);
      return () => clearTimeout(t);
    }

    const pause = setTimeout(() => {
      setTaglineIdx((idx) => (idx + 1) % phrases.length);
      setTypedLength(0);
    }, 2400);
    return () => clearTimeout(pause);
  }, [taglineIdx, typedLength]);

  useEffect(() => {
    const syncFromHash = () => {
      const route = parseRouteFromHash(window.location.hash);
      setActivePage(route.page);
      setActiveProjectPageId(route.projectId);
      if (route.taskId) {
        const found = tasks.find((t) => t.id === route.taskId);
        if (found) setSelectedTaskModal(found);
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return projects.filter((p) => {
      const statusOk = projectStatusFilter === 'All' || p.status === projectStatusFilter;
      const domainOk = projectDomainFilter === 'All Domains' || p.domain === projectDomainFilter;
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.domain || '').toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return statusOk && domainOk && searchOk;
    });
  }, [projectStatusFilter, projectDomainFilter, projectSearch]);

  const navigateToPage = (pageName, options = {}) => {
    const clean = pageName.replace(/^#/, '') || 'home';
    setMobileMenuOpen(false);

    if (clean.startsWith('project/')) {
      const id = clean.slice('project/'.length);
      setActivePage('project-detail');
      setActiveProjectPageId(id);
      window.history.pushState(null, '', `#project/${id}`);
    } else {
      const route = parseRouteFromHash(`#${clean}`);
      setActivePage(route.page);
      setActiveProjectPageId(null);
      window.history.pushState(null, '', `#${route.page}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (options.focusHire) {
      setTimeout(() => {
        hireNameRef.current?.focus({ preventScroll: true });
      }, 150);
    }
  };

  const handleNavClick = (e, pageName, options = {}) => {
    e.preventDefault();
    navigateToPage(pageName, options);
  };

  const openToolById = (toolIdOrName) => {
    const found = findTool(toolIdOrName);
    if (found) setSelectedToolModal(found);
  };

  const handleExploreTasksFromTool = (keyword) => {
    setActiveTaskCategory('All');
    setTaskSearch(keyword || '');
    navigateToPage('tasks');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      showToast(`Copied ${SITE_CONFIG.email} to clipboard`);
    } catch {
      showToast(SITE_CONFIG.email);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.phone);
      showToast(`Copied ${SITE_CONFIG.phone} to clipboard`);
    } catch {
      showToast(SITE_CONFIG.phone);
    }
  };

  const handleScopeService = (serviceTitle) => {
    setSelectedService(serviceTitle);
    setSubmittedBrief(null);
    navigateToPage('hire', { focusHire: true });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (contactName.trim().length < 2) errors.name = 'Please enter your name.';
    if (!EMAIL_REGEX.test(contactEmail.trim())) errors.email = 'Please enter a valid email.';
    if (contactMessage.trim().length < 10) errors.message = 'Please enter a short message (10+ characters).';
    setContactErrors(errors);
    if (Object.keys(errors).length > 0) {
      showToast('Please fix the highlighted fields.');
      return;
    }

    const body = `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\nMessage:\n${contactMessage.trim()}`;
    const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `CloudOpsPro Message from ${contactName.trim()}`
    )}&body=${encodeURIComponent(body)}`;

    setContactSent({ name: contactName.trim(), body, mailtoHref });
    const a = document.createElement('a');
    a.href = mailtoHref;
    a.click();
    showToast('Message validated! Email draft ready.');
  };

  const buildHireBriefText = () => {
    return [
      `Engagement Type: ${selectedEngagement}`,
      `Primary Service: ${selectedService}`,
      `Target Timeline: ${selectedTimeline}`,
      `Name: ${hireName.trim()}`,
      `Reply Email: ${hireEmail.trim()}`,
      '',
      'Project Scope:',
      hireNotes.trim()
    ].join('\n');
  };

  const handleHireSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (hireName.trim().length < 2) errors.hireName = 'Please enter your name (at least 2 characters).';
    if (!EMAIL_REGEX.test(hireEmail.trim())) errors.hireEmail = 'Please enter a valid email address.';
    if (hireNotes.trim().length < 15) {
      errors.hireNotes = 'Please describe your project requirements (at least 15 characters).';
    }
    setHireErrors(errors);
    if (Object.keys(errors).length > 0) {
      showToast('Please fix the highlighted fields.');
      return;
    }

    setIsHiringSubmitting(true);
    const briefText = buildHireBriefText();
    const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `Project Inquiry — ${selectedService}`
    )}&body=${encodeURIComponent(briefText)}`;
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    let deliveryMode = 'mailto';
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: hireName.trim(),
            email: hireEmail.trim(),
            engagement: selectedEngagement,
            service: selectedService,
            timeline: selectedTimeline,
            message: hireNotes.trim()
          })
        });
        if (res.ok) deliveryMode = 'endpoint';
      } catch {
        deliveryMode = 'mailto';
      }
    }

    setIsHiringSubmitting(false);
    setSubmittedBrief({ briefText, mailtoHref, deliveryMode });

    if (deliveryMode === 'endpoint') {
      showToast('Project inquiry sent!');
    } else {
      const a = document.createElement('a');
      a.href = mailtoHref;
      a.click();
      showToast('Project brief validated & email draft prepared.');
    }
  };

  const handleCopyHireBrief = async () => {
    const preview = [
      `Engagement Type: ${selectedEngagement}`,
      `Primary Service: ${selectedService}`,
      `Target Timeline: ${selectedTimeline}`,
      `Name: ${hireName.trim() || 'Not provided'}`,
      `Reply Email: ${hireEmail.trim() || 'Not provided'}`,
      '',
      'Project Scope:',
      hireNotes.trim() || 'Looking to discuss Azure Cloud / DevOps implementation.'
    ].join('\n');

    try {
      await navigator.clipboard.writeText(preview);
      showToast('Project brief copied to clipboard');
    } catch {
      showToast('Unable to access clipboard');
    }
  };

  const filteredTasks = useMemo(() => {
    const q = taskSearch.trim().toLowerCase();
    return tasks.filter((task) => {
      const catMatch = activeTaskCategory === 'All' || task.category === activeTaskCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return [
        task.title,
        task.category,
        task.track,
        task.objective,
        task.useCase,
        ...task.technologies,
        ...task.commands
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [taskSearch, activeTaskCategory]);

  const filteredTech =
    activeTechCat === 'all'
      ? techStack
      : techStack.filter((item) => item.category === activeTechCat);

  const activeProjectPage = activeProjectPageId
    ? projects.find((p) => p.id === activeProjectPageId)
    : null;

  const activeDiagramMeta =
    diagramTabs.find((d) => d.id === activeDiagramId) || diagramTabs[0];

  return (
    <div className="app-shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      <header className="navbar-wrap">
        <div className="navbar">
          <a className="brand" href="#home" onClick={(e) => handleNavClick(e, 'home')}>
            <span className="brand-mark">
              <Cloud size={19} />
            </span>
            <span className="brand-text">
              CloudOps<span>Pro</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive =
                activePage === item.id ||
                (item.id === 'projects' && activePage === 'project-detail');
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={isActive ? 'is-active' : ''}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a
              href="#hire"
              className={`nav-cta ${activePage === 'hire' ? 'is-active' : ''}`}
              onClick={(e) => handleNavClick(e, 'hire', { focusHire: true })}
            >
              Hire for a Project <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activePage === item.id ? 'is-active' : ''}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#hire"
              className="mobile-drawer-cta"
              onClick={(e) => handleNavClick(e, 'hire', { focusHire: true })}
            >
              Hire for a Project <ArrowUpRight size={15} />
            </a>
          </div>
        )}
      </header>

      <main className="page-container">
        {activePage === 'home' && (
          <>
            <section className="hero" id="home">
              <div className="hero-copy">
                <div className="status-pill status-pill-ai">
                  <span className="pulse-dot" />
                  <span>{PROFILE.ownerName.toUpperCase()} · {PROFILE.role.toUpperCase()}</span>
                </div>

                <h1>
                  Zero-Trust Azure Cloud,
                  <br />
                  <span className="gradient-text">DevSecOps &amp; AI Ops.</span>
                </h1>

                <div className="typing-line" aria-live="polite">
                  <Sparkles size={15} />
                  <span>
                    {PROFILE.typingTaglines[taglineIdx % PROFILE.typingTaglines.length].slice(
                      0,
                      typedLength
                    )}
                  </span>
                  <span className="typing-cursor" aria-hidden="true">|</span>
                </div>

                <p className="hero-lead">
                  {PROFILE.experienceSummary} ({PROFILE.location}). Building modular Terraform IaC,
                  autonomous CI/CD gates, Dockerized microservices, and next-gen AIOps / MCP / RAG
                  infrastructure.
                </p>

                <div className="hero-tech-chips" aria-label="Core AI and Cloud technologies">
                  <button type="button" className="tech-chip-btn" onClick={() => openToolById('aiops-mcp-rag')}>
                    <Bot size={13} /> AIOps &amp; MCP Tooling
                  </button>
                  <button type="button" className="tech-chip-btn" onClick={() => openToolById('azure-cloud')}>
                    <Cloud size={13} /> Azure Landing Zones
                  </button>
                  <button type="button" className="tech-chip-btn" onClick={() => openToolById('terraform')}>
                    <Layers3 size={13} /> Modular Terraform
                  </button>
                  <button type="button" className="tech-chip-btn" onClick={() => openToolById('trivy-trufflehog')}>
                    <ShieldCheck size={13} /> DevSecOps Gates
                  </button>
                  <button type="button" className="tech-chip-btn" onClick={() => openToolById('docker-nginx')}>
                    <Container size={13} /> Docker &amp; Nginx
                  </button>
                </div>

                <div className="hero-cta-row">
                  <a
                    className="btn-primary"
                    href="#hire"
                    onClick={(e) => handleNavClick(e, 'hire', { focusHire: true })}
                  >
                    Hire for a Project <ArrowUpRight size={17} />
                  </a>
                  <a
                    className="btn-secondary"
                    href="#tasks"
                    onClick={(e) => handleNavClick(e, 'tasks')}
                  >
                    Explore DevOps Tasks
                  </a>
                  <a
                    className="btn-secondary"
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} /> GitHub Repos
                  </a>
                </div>

                <div className="hero-sub-actions">
                  <a className="social-pill" href={SITE_CONFIG.phoneHref}>
                    <Phone size={14} /> {SITE_CONFIG.phone}
                  </a>
                  <button type="button" className="btn-ghost" onClick={handleCopyEmail}>
                    <Copy size={13} /> {SITE_CONFIG.email}
                  </button>
                  <a
                    className="social-pill"
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin size={14} /> LinkedIn
                  </a>
                </div>
              </div>

              <div className="hero-visual-wrap">
                <HeroImageSlider
                  onOpenSlideTarget={(targetPage) => navigateToPage(targetPage)}
                />
              </div>
            </section>

            <section className="standards-strip" aria-label="Highlights">
              {engineeringStandards.map((item) => (
                <div className="standard-card" key={item.label}>
                  <span className="standard-label">{item.label}</span>
                  <strong className="standard-value">{item.value}</strong>
                  <span className="standard-detail">{item.detail}</span>
                </div>
              ))}
            </section>

            <section className="section">
              <div className="section-head">
                <div>
                  <div className="eyebrow">AI &amp; CLOUD TECHNOLOGY STACK</div>
                  <h2>
                    Modern engineering across <span>AIOps, Cloud &amp; Security.</span>
                  </h2>
                </div>
                <p className="section-sub">
                  Combining Azure infrastructure, Terraform automation, shift-left DevSecOps, and
                  AI-driven telemetry workflows.
                </p>
              </div>

              <div className="ai-pillars-grid">
                {PROFILE.aiTechPillars.map((pillar) => (
                  <article
                    className="ai-pillar-card is-clickable"
                    key={pillar.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect ${pillar.title} details and benefits`}
                    onClick={() => openToolById(pillar.toolId)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openToolById(pillar.toolId);
                      }
                    }}
                  >
                    <span className="eyebrow">{pillar.badge}</span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.desc}</p>
                    <div className="tool-tags">
                      {pillar.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="tool-card-cue">
                      <span>Details &amp; Benefits</span>
                      <ArrowRight size={13} />
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="section section-bordered">
              <div className="section-head">
                <div>
                  <div className="eyebrow">FEATURED GITHUB SYSTEMS · 22 PUBLIC REPOS</div>
                  <h2>
                    Built &amp; published on <span>GitHub.</span>
                  </h2>
                </div>
                <a
                  className="btn-secondary"
                  href={`${SITE_CONFIG.githubUrl}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} /> View All Repositories <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="github-repos-grid">
                {PROFILE.featuredRepos.map((repo) => (
                  <article className="github-repo-card" key={repo.name}>
                    <div className="repo-card-top">
                      <span className="repo-title">
                        <FolderGit2 size={16} /> {repo.name}
                      </span>
                      <span className="track-badge">{repo.badge}</span>
                    </div>
                    <div className="repo-stack">{repo.stack}</div>
                    <p>{repo.description}</p>
                    <div className="repo-actions">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="service-link"
                      >
                        <Github size={14} /> Open Repo <ArrowUpRight size={13} />
                      </a>
                      <button
                        type="button"
                        className="service-link"
                        onClick={() => navigateToPage(`project/${repo.relatedProjectId}`)}
                      >
                        Architecture View <ArrowRight size={13} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="section section-bordered">
              <div className="section-head">
                <div>
                  <div className="eyebrow">EXPLORE SECTIONS</div>
                  <h2>
                    Jump directly to <span>any section.</span>
                  </h2>
                </div>
              </div>

              <div className="quick-nav-grid">
                <button
                  type="button"
                  className="quick-nav-card"
                  onClick={() => navigateToPage('services')}
                >
                  <Cloud size={22} />
                  <h3>Freelance Services</h3>
                  <p>Azure Landing Zones, Terraform IaC, CI/CD pipelines, DevSecOps &amp; Docker VM hosting.</p>
                  <span>Open Services <ArrowRight size={14} /></span>
                </button>

                <button
                  type="button"
                  className="quick-nav-card"
                  onClick={() => navigateToPage('tasks')}
                >
                  <Terminal size={22} />
                  <h3>Practical DevOps Tasks ({tasks.length})</h3>
                  <p>Step-by-step Azure, Terraform, CI/CD, DevSecOps, Docker, and Linux/K8s playbooks.</p>
                  <span>Explore Tasks <ArrowRight size={14} /></span>
                </button>

                <button
                  type="button"
                  className="quick-nav-card"
                  onClick={() => navigateToPage('projects')}
                >
                  <Layers3 size={22} />
                  <h3>Projects &amp; Architecture ({projects.length})</h3>
                  <p>Dedicated project pages with network diagrams, challenges, solutions, and code.</p>
                  <span>View Projects <ArrowRight size={14} /></span>
                </button>

                <button
                  type="button"
                  className="quick-nav-card"
                  onClick={() => navigateToPage('experience')}
                >
                  <Briefcase size={22} />
                  <h3>Experience &amp; Tech Stack</h3>
                  <p>~5 years IT &amp; Cloud/DevOps background separated cleanly from labs &amp; study.</p>
                  <span>View Experience <ArrowRight size={14} /></span>
                </button>
              </div>
            </section>
          </>
        )}

        {activePage === 'services' && (
          <section className="section" id="services">
            <div className="section-head">
              <div>
                <div className="eyebrow">FREELANCING &amp; CONSULTING SERVICES</div>
                <h2>
                  Services built for <span>real cloud delivery.</span>
                </h2>
              </div>
              <p className="section-sub">
                Click any service card to view full scope and deliverables, or click Scope this to
                start a project request.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const Icon = serviceIconMap[service.id] || Cloud;
                return (
                  <article
                    className="service-card is-clickable"
                    key={service.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect ${service.title} details`}
                    onClick={() => setSelectedServiceModal(service)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedServiceModal(service);
                      }
                    }}
                  >
                    <div className="service-top">
                      <div className="service-icon">
                        <Icon size={20} />
                      </div>
                      <span className="service-num">{service.num}</span>
                    </div>

                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>

                    <div className="tool-tags tool-tags-interactive">
                      {service.tools.map((tool) => (
                        <button
                          key={tool}
                          type="button"
                          className="tool-chip-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            openToolById(tool);
                          }}
                        >
                          {tool}
                        </button>
                      ))}
                    </div>

                    <div className="service-footer">
                      <span className="deliverable">{service.typicalDuration} · View specs</span>
                      <button
                        type="button"
                        className="service-link"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleScopeService(service.title);
                        }}
                      >
                        Scope this <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="subpage-section">
              <div className="section-head">
                <div>
                  <div className="eyebrow">HOW ENGAGEMENTS WORK</div>
                  <h2>
                    Simple 4-step <span>delivery workflow.</span>
                  </h2>
                </div>
              </div>

              <div className="workflow-grid">
                {workflowPhases.map((item) => (
                  <div className="workflow-card" key={item.step}>
                    <span className="workflow-step">STEP {item.step}</span>
                    <h3>{item.phase}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activePage === 'tasks' && (
          <section className="section" id="tasks">
            <div className="section-head">
              <div>
                <div className="eyebrow">PRACTICAL DEVOPS TASKS</div>
                <h2>
                  Hands-on tasks, labs &amp; <span>step-by-step guides.</span>
                </h2>
              </div>
              <p className="section-sub">
                Filter by category or search any tool (Bastion, tfsec, Trivy, Nginx, Helm). Click
                any card to open full commands, configs, and troubleshooting.
              </p>
            </div>

            <div className="tasks-toolbar">
              <div className="task-search-box">
                <Search size={16} />
                <input
                  type="search"
                  aria-label="Search tasks and technologies"
                  placeholder="Search tasks, tools, commands..."
                  value={taskSearch}
                  onChange={(e) => setTaskSearch(e.target.value)}
                />
                {taskSearch && (
                  <button
                    type="button"
                    className="clear-search-btn"
                    onClick={() => setTaskSearch('')}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="filter-pills" role="tablist" aria-label="Filter tasks by category">
                {taskCategories.map((cat) => {
                  const count =
                    cat === 'All'
                      ? tasks.length
                      : tasks.filter((t) => t.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeTaskCategory === cat}
                      className={`filter-pill ${activeTaskCategory === cat ? 'is-active' : ''}`}
                      onClick={() => setActiveTaskCategory(cat)}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="empty-state-box">
                <p>No tasks match your search or selected category.</p>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setTaskSearch('');
                    setActiveTaskCategory('All');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="tasks-grid">
                {filteredTasks.map((task) => (
                  <article
                    key={task.id}
                    className="task-card is-clickable"
                    tabIndex={0}
                    role="button"
                    aria-label={`Open task details for ${task.title}`}
                    onClick={() => setSelectedTaskModal(task)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedTaskModal(task);
                      }
                    }}
                  >
                    <div className="task-card-top">
                      <span className="eyebrow">{task.category}</span>
                      <span className="track-badge">{task.track}</span>
                    </div>
                    <h3>{task.title}</h3>
                    <p>{task.objective}</p>

                    <div className="tool-tags">
                      {task.technologies.slice(0, 4).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <div className="task-card-foot">
                      <span>{task.steps.length} steps · {task.commands.length} commands</span>
                      <span className="service-link">
                        View Details <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activePage === 'projects' && (
          <section className="section page-fade-in" id="projects">
            <div className="section-head">
              <div>
                <div className="eyebrow">PROJECTS &amp; ARCHITECTURE</div>
                <h2>
                  Practical cloud builds &amp; <span>system diagrams.</span>
                </h2>
              </div>
              <p className="section-sub">
                Click any project to open its full dedicated architecture guide, or click any tool
                badge for a detailed tool explanation.
              </p>
            </div>

            <ProjectsDashboard
              projects={projects}
              statusFilter={projectStatusFilter}
              onStatusChange={setProjectStatusFilter}
              domainFilter={projectDomainFilter}
              onDomainChange={setProjectDomainFilter}
              searchQuery={projectSearch}
              onSearchChange={setProjectSearch}
              filteredCount={filteredProjects.length}
            />

            {filteredProjects.length === 0 ? (
              <div className="empty-state">
                <p>No projects match your current filter. Try clearing the search or choosing All.</p>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => {
                    setProjectStatusFilter('All');
                    setProjectDomainFilter('All Domains');
                    setProjectSearch('');
                  }}
                >
                  Reset Project Filters
                </button>
              </div>
            ) : (
              <div className="projects-list">
                {filteredProjects.map((project) => (
                  <article
                    className="project-row is-clickable"
                    key={project.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open dedicated project page for ${project.title}`}
                    onClick={() => navigateToPage(`project/${project.id}`)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigateToPage(`project/${project.id}`);
                      }
                    }}
                  >
                    <div className="project-diagram-pane">
                      <ArchitectureVisual
                        type={project.diagramType}
                        imageSrc={project.diagramImage}
                        title={project.title}
                      />
                    </div>

                    <div className="project-info-pane">
                      <div className="project-head-meta">
                        <span className="project-tag">{project.tag}</span>
                        <span
                          className={`proj-status-badge ${
                            project.status === 'Completed' ? 'is-done' : 'is-study'
                          }`}
                        >
                          {project.status === 'Completed' ? '✓ Completed' : '◎ Active Study'}
                        </span>
                        <span className="track-badge">{project.track}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>

                      <ul className="project-outcomes">
                        {(project.clientBenefits || []).map((benefit) => (
                          <li key={benefit}>
                            <CheckCircle2 size={15} />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="tool-tags tool-tags-interactive">
                        {project.stack.slice(0, 5).map((tech) => (
                          <button
                            key={tech}
                            type="button"
                            className="tool-chip-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              openToolById(tech);
                            }}
                          >
                            {tech}
                          </button>
                        ))}
                        {project.stack.length > 5 && (
                          <span>+{project.stack.length - 5} more</span>
                        )}
                      </div>

                      <div className="project-actions">
                        <button
                          type="button"
                          className="btn-primary btn-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigateToPage(`project/${project.id}`);
                          }}
                        >
                          <Eye size={14} />
                          <span>Open Project Page</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="subpage-section">
              <div className="section-head">
                <div>
                  <div className="eyebrow">INTERACTIVE ARCHITECTURE VIEWER</div>
                  <h2>
                    Switch blueprints <span>across stacks.</span>
                  </h2>
                </div>
                <div className="filter-pills" role="tablist" aria-label="Select architecture diagram">
                  {diagramTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeDiagramId === tab.id}
                      className={`filter-pill ${activeDiagramId === tab.id ? 'is-active' : ''}`}
                      onClick={() => setActiveDiagramId(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="diagram-viewer-card">
                <ArchitectureVisual
                  type={activeDiagramMeta.id}
                  imageSrc={activeDiagramMeta.imageSrc}
                  title={activeDiagramMeta.label}
                />
                <div className="diagram-viewer-foot">
                  <p>{activeDiagramMeta.caption}</p>
                </div>
                {(() => {
                  const matchedProj = projects.find((p) => p.diagramType === activeDiagramMeta.id);
                  const points =
                    matchedProj?.architectureExplanation ||
                    matchedProj?.detailedGuide?.overview?.examplePoints;
                  if (!points) return null;
                  return (
                    <div className="arch-explain-grid">
                      {points.map((step) => (
                        <div className="arch-explain-card" key={step}>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>
          </section>
        )}

        {activePage === 'project-detail' && activeProjectPage && (
          activeProjectPage.customView === 'azure-migration' ? (
            <MigrationProjectPage
              project={activeProjectPage}
              onBack={() => navigateToPage('projects')}
              onSelectTool={openToolById}
            />
          ) : (
            <ProjectDetailPage
              project={activeProjectPage}
              onBack={() => navigateToPage('projects')}
              onSelectTool={openToolById}
            />
          )
        )}

        {activePage === 'experience' && (
          <section className="section" id="experience">
            <div className="about-banner">
              <div className="about-emblem">
                <div className="emblem-ring">
                  <Terminal size={28} />
                </div>
                <span>{PROFILE.role.toUpperCase()}</span>
                <strong>{PROFILE.ownerName}</strong>
                <small className="emblem-exp">{PROFILE.brand} · {PROFILE.experienceSummary}</small>
              </div>
              <div className="about-content">
                <div className="eyebrow">ABOUT &amp; EXPERIENCE</div>
                <h2>
                  {PROFILE.ownerName} — <span>{PROFILE.role}</span>
                </h2>
                <p>{PROFILE.bio}</p>
                <p className="honesty-callout">{PROFILE.honestyNote}</p>
                <div className="about-highlights">
                  <span>
                    <Network size={14} /> Hub-and-Spoke Azure Networking
                  </span>
                  <span>
                    <Layers3 size={14} /> Modular Terraform + Blob Versioning
                  </span>
                  <span>
                    <ShieldCheck size={14} /> DevSecOps Pipeline Gates
                  </span>
                </div>
              </div>
            </div>

            <div className="subpage-section">
              <div className="section-head">
                <div>
                  <div className="eyebrow">EXPERIENCE BREAKDOWN</div>
                  <h2>
                    Hands-on work, labs &amp; <span>active study.</span>
                  </h2>
                </div>
              </div>

              <div className="experience-grid">
                {PROFILE.experienceTracks.map((track) => (
                  <article className="experience-card" key={track.id}>
                    <div className="experience-card-top">
                      <span className="track-badge">{track.badge}</span>
                      <span className="experience-period">{track.period}</span>
                    </div>
                    <h3>{track.title}</h3>
                    <p>{track.summary}</p>
                    <ul className="detail-checklist">
                      {track.highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={14} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div className="subpage-section">
              <div className="section-head">
                <div>
                  <div className="eyebrow">TECH STACK MATRIX</div>
                  <h2>
                    Tools &amp; <span>proficiency tracks.</span>
                  </h2>
                </div>
                <div className="filter-pills" role="tablist" aria-label="Filter tech stack">
                  {techCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTechCat === cat.id}
                      className={`filter-pill ${activeTechCat === cat.id ? 'is-active' : ''}`}
                      onClick={() => setActiveTechCat(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="stack-grid">
                {filteredTech.map((tech) => (
                  <button
                    type="button"
                    className="stack-card is-clickable stack-card-btn"
                    key={tech.name}
                    onClick={() => openToolById(tech.toolId)}
                  >
                    <div className="stack-header">
                      <strong>{tech.name}</strong>
                      <span className="track-badge">{tech.track}</span>
                    </div>
                    <p>{tech.role}</p>
                    <span className="tool-card-cue">
                      View Details &amp; Benefits <ArrowRight size={13} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {activePage === 'journal' && (
          <section className="section" id="journal">
            <div className="section-head">
              <div>
                <div className="eyebrow">TECHNICAL JOURNAL &amp; KNOWLEDGE BASE</div>
                <h2>
                  Field notes &amp; <span>engineering lessons.</span>
                </h2>
              </div>
              <p className="section-sub">
                Practical notes on Terraform state locking, DevSecOps scanning pipelines, Docker
                on Azure VMs, and Kubernetes study.
              </p>
            </div>

            <div className="journal-grid">
              {journalEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="journal-card is-clickable"
                  tabIndex={0}
                  role="button"
                  aria-label={`Read journal note: ${entry.title}`}
                  onClick={() => setSelectedJournalModal(entry)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedJournalModal(entry);
                    }
                  }}
                >
                  <div className="task-card-top">
                    <span className="eyebrow">{entry.category} · {entry.readTime}</span>
                    <span className="track-badge">{entry.track}</span>
                  </div>
                  <h3>{entry.title}</h3>
                  <p>{entry.summary}</p>
                  <div className="task-card-foot">
                    <span>{entry.takeaways.length} key takeaways</span>
                    <span className="service-link">
                      <BookOpen size={13} /> Read Note
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activePage === 'contact' && (
          <section className="section" id="contact">
            <div className="contact-grid">
              <div className="contact-info">
                <div className="eyebrow">DIRECT CONTACT</div>
                <h2>
                  Get in touch with <span>{PROFILE.ownerName}.</span>
                </h2>
                <p>
                  Have a quick question, networking inquiry, or want to connect directly? Call,
                  email, or send a short message below. Looking to scope a freelance project? Use
                  the dedicated{' '}
                  <a
                    href="#hire"
                    className="inline-link"
                    onClick={(e) => handleNavClick(e, 'hire', { focusHire: true })}
                  >
                    Hire for a Project
                  </a>{' '}
                  page.
                </p>

                <div className="contact-cards">
                  <div className="contact-mini-card">
                    <span>Mobile Number</span>
                    <div className="contact-email-row">
                      <a href={SITE_CONFIG.phoneHref}>
                        <strong>{SITE_CONFIG.phone}</strong>
                      </a>
                      <button type="button" onClick={handleCopyPhone} aria-label="Copy phone number">
                        <Copy size={14} /> Copy
                      </button>
                    </div>
                  </div>

                  <div className="contact-mini-card">
                    <span>Email Address</span>
                    <div className="contact-email-row">
                      <a href={`mailto:${SITE_CONFIG.email}`}>
                        <strong>{SITE_CONFIG.email}</strong>
                      </a>
                      <button type="button" onClick={handleCopyEmail} aria-label="Copy email address">
                        <Copy size={14} /> Copy
                      </button>
                    </div>
                  </div>

                  <div className="contact-mini-card">
                    <span>Social Profiles</span>
                    <div className="contact-links-row">
                      <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer">
                        <Linkedin size={15} /> LinkedIn
                      </a>
                      <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github size={15} /> GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {contactSent ? (
                <div className="contact-form contact-confirmation" role="status" aria-live="polite">
                  <div className="form-header">
                    <CheckCircle2 size={16} />
                    <span>message-ready</span>
                  </div>
                  <h3>Thanks, {contactSent.name}!</h3>
                  <p className="confirm-copy">
                    Your email draft has been prepared. You can launch your mail client or copy the
                    message below.
                  </p>
                  <pre className="confirm-preview">{contactSent.body}</pre>
                  <div className="form-actions">
                    <a href={contactSent.mailtoHref} className="btn-primary">
                      <Mail size={15} /> Open Email Client
                    </a>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => {
                        setContactSent(null);
                        setContactName('');
                        setContactEmail('');
                        setContactMessage('');
                      }}
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
                  <div className="form-header">
                    <Mail size={15} />
                    <span>Quick Contact Message</span>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your full name"
                      value={contactName}
                      className={contactErrors.name ? 'has-error' : ''}
                      onChange={(e) => {
                        setContactName(e.target.value);
                        if (contactErrors.name) setContactErrors((p) => ({ ...p, name: undefined }));
                      }}
                    />
                    {contactErrors.name && (
                      <span className="field-error" role="alert">
                        <AlertCircle size={12} /> {contactErrors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Your Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={contactEmail}
                      className={contactErrors.email ? 'has-error' : ''}
                      onChange={(e) => {
                        setContactEmail(e.target.value);
                        if (contactErrors.email) {
                          setContactErrors((p) => ({ ...p, email: undefined }));
                        }
                      }}
                    />
                    {contactErrors.email && (
                      <span className="field-error" role="alert">
                        <AlertCircle size={12} /> {contactErrors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Message *</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Write a short message..."
                      value={contactMessage}
                      className={contactErrors.message ? 'has-error' : ''}
                      onChange={(e) => {
                        setContactMessage(e.target.value);
                        if (contactErrors.message) {
                          setContactErrors((p) => ({ ...p, message: undefined }));
                        }
                      }}
                    />
                    {contactErrors.message && (
                      <span className="field-error" role="alert">
                        <AlertCircle size={12} /> {contactErrors.message}
                      </span>
                    )}
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn-primary">
                      <Send size={15} /> Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}

        {activePage === 'hire' && (
          <section className="section" id="hire">
            <div className="contact-grid">
              <div className="contact-info">
                <div className="eyebrow">HIRE FOR A PROJECT</div>
                <h2>
                  Scope your Azure or DevOps <span>project buildout.</span>
                </h2>
                <p>
                  Select the service you need, target timeline, and brief requirements. I will
                  review your scope and respond with clear next steps.
                </p>

                <div className="contact-cards">
                  <div className="contact-mini-card">
                    <span>Consultant</span>
                    <strong>{PROFILE.ownerName} · {PROFILE.role}</strong>
                  </div>
                  <div className="contact-mini-card">
                    <span>What We Can Build Together</span>
                    <strong>Azure Hub-Spoke · Terraform Modules · CI/CD · Docker &amp; DevSecOps</strong>
                  </div>
                  <div className="contact-mini-card">
                    <span>Prefer a Direct Call?</span>
                    <div className="contact-email-row">
                      <a href={SITE_CONFIG.phoneHref}>
                        <strong>{SITE_CONFIG.phone}</strong>
                      </a>
                      <button type="button" onClick={handleCopyPhone}>
                        <Copy size={14} /> Copy
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {submittedBrief ? (
                <div className="contact-form contact-confirmation" role="status" aria-live="polite">
                  <div className="form-header">
                    <CheckCircle2 size={16} />
                    <span>
                      {submittedBrief.deliveryMode === 'endpoint'
                        ? 'inquiry-dispatched.log'
                        : 'inquiry-validated.ready'}
                    </span>
                  </div>

                  <h3>
                    {submittedBrief.deliveryMode === 'endpoint'
                      ? 'Project inquiry sent successfully'
                      : 'Project brief validated & ready to send'}
                  </h3>
                  <p className="confirm-copy">
                    {submittedBrief.deliveryMode === 'endpoint'
                      ? 'Your project inquiry has been delivered.'
                      : 'Your email client has been triggered with your project scope. You can also copy the brief below.'}
                  </p>

                  <pre className="confirm-preview">{submittedBrief.briefText}</pre>

                  <div className="form-actions">
                    <a href={submittedBrief.mailtoHref} className="btn-primary">
                      <Mail size={15} /> Launch Email Client
                    </a>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={async () => {
                        await navigator.clipboard.writeText(submittedBrief.briefText);
                        showToast('Structured brief copied to clipboard');
                      }}
                    >
                      <Copy size={15} /> Copy Brief
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => {
                        setSubmittedBrief(null);
                        setHireName('');
                        setHireEmail('');
                        setHireNotes('');
                      }}
                    >
                      New Project Scope
                    </button>
                  </div>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleHireSubmit} noValidate>
                  <div className="form-header">
                    <Briefcase size={15} />
                    <span>Project Scope Builder</span>
                  </div>

                  <div className="form-group">
                    <span className="field-label">Engagement Model</span>
                    <div className="timeline-pills">
                      {engagementModels.map((model) => (
                        <button
                          key={model}
                          type="button"
                          className={`timeline-pill ${selectedEngagement === model ? 'is-active' : ''}`}
                          onClick={() => setSelectedEngagement(model)}
                        >
                          {model}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="service-select">Service Needed</label>
                    <select
                      id="service-select"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <span className="field-label">Target Timeline</span>
                    <div className="timeline-pills">
                      {timelines.map((t) => (
                        <button
                          key={t}
                          type="button"
                          className={`timeline-pill ${selectedTimeline === t ? 'is-active' : ''}`}
                          onClick={() => setSelectedTimeline(t)}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="hire-name">Your Name *</label>
                      <input
                        ref={hireNameRef}
                        id="hire-name"
                        type="text"
                        placeholder="Alex Rivera"
                        value={hireName}
                        aria-invalid={Boolean(hireErrors.hireName)}
                        className={hireErrors.hireName ? 'has-error' : ''}
                        onChange={(e) => {
                          setHireName(e.target.value);
                          if (hireErrors.hireName) {
                            setHireErrors((prev) => ({ ...prev, hireName: undefined }));
                          }
                        }}
                      />
                      {hireErrors.hireName && (
                        <span className="field-error" role="alert">
                          <AlertCircle size={12} /> {hireErrors.hireName}
                        </span>
                      )}
                    </div>
                    <div className="form-group">
                      <label htmlFor="hire-email">Work Email *</label>
                      <input
                        id="hire-email"
                        type="email"
                        placeholder="alex@company.com"
                        value={hireEmail}
                        aria-invalid={Boolean(hireErrors.hireEmail)}
                        className={hireErrors.hireEmail ? 'has-error' : ''}
                        onChange={(e) => {
                          setHireEmail(e.target.value);
                          if (hireErrors.hireEmail) {
                            setHireErrors((prev) => ({ ...prev, hireEmail: undefined }));
                          }
                        }}
                      />
                      {hireErrors.hireEmail && (
                        <span className="field-error" role="alert">
                          <AlertCircle size={12} /> {hireErrors.hireEmail}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="hire-notes">Project Requirements *</label>
                    <textarea
                      id="hire-notes"
                      rows={3}
                      placeholder="Describe your Azure setup, Terraform modules, CI/CD workflow, or Docker goal..."
                      value={hireNotes}
                      aria-invalid={Boolean(hireErrors.hireNotes)}
                      className={hireErrors.hireNotes ? 'has-error' : ''}
                      onChange={(e) => {
                        setHireNotes(e.target.value);
                        if (hireErrors.hireNotes) {
                          setHireErrors((prev) => ({ ...prev, hireNotes: undefined }));
                        }
                      }}
                    />
                    {hireErrors.hireNotes && (
                      <span className="field-error" role="alert">
                        <AlertCircle size={12} /> {hireErrors.hireNotes}
                      </span>
                    )}
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn-primary" disabled={isHiringSubmitting}>
                      <Send size={15} /> {isHiringSubmitting ? 'Validating...' : 'Submit Project Inquiry'}
                    </button>
                    <button type="button" className="btn-secondary" onClick={handleCopyHireBrief}>
                      <Copy size={15} /> Copy Brief
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-left">
          <a className="brand" href="#home" onClick={(e) => handleNavClick(e, 'home')}>
            <span className="brand-mark">
              <Cloud size={17} />
            </span>
            <span className="brand-text">
              CloudOps<span>Pro</span>
            </span>
          </a>
          <p>{PROFILE.ownerName} · {PROFILE.domain} · {PROFILE.role}</p>
        </div>

        <div className="footer-right">
          <div className="footer-socials">
            <a href={SITE_CONFIG.phoneHref} aria-label="Call Mobile Number" title={SITE_CONFIG.phone}>
              <Phone size={17} />
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a href={`mailto:${SITE_CONFIG.email}`} aria-label="Email">
              <Mail size={17} />
            </a>
          </div>
          <span className="copyright">© {new Date().getFullYear()} {PROFILE.ownerName} · CloudOpsPro.</span>
        </div>
      </footer>

      <ToolDetailModal
        tool={selectedToolModal}
        onClose={() => setSelectedToolModal(null)}
        onExploreTasks={handleExploreTasksFromTool}
      />

      <ServiceModal
        service={selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
        onHireService={handleScopeService}
        onSelectTool={openToolById}
      />

      <TaskDetailModal
        task={selectedTaskModal}
        onClose={() => setSelectedTaskModal(null)}
      />

      <JournalModal
        entry={selectedJournalModal}
        onClose={() => setSelectedJournalModal(null)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={(hash) => navigateToPage(hash, { focusHire: hash === '#hire' })}
        onRunPipeline={() => navigateToPage('projects')}
        onCopyEmail={handleCopyEmail}
        onSelectTask={(t) => {
          navigateToPage('tasks');
          setSelectedTaskModal(t);
        }}
      />

      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={15} />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
