import React, { useEffect, useState } from 'react';
import {
  Activity,
  Box,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  GitCommit,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Maximize2,
  Network,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  X
} from 'lucide-react';

const BLUEPRINT_DIAGRAMS = {
  'monitoring-platform': {
    header: 'BLUEPRINT: CENTRALIZED MONITORING & ALERTING',
    badge: 'OBSERVABILITY',
    topTitle: 'Azure Monitor + Prometheus + Grafana Observability Hub',
    topSub: 'Scrape targets across multi-VM Linux & Windows fleets',
    boxes: [
      { title: 'Linux / Azure VMs', sub: 'Node Exporter · CPU/RAM/Disk' },
      { title: 'Prometheus + Azure Monitor', sub: 'PromQL Rules · Log Analytics' },
      { title: 'Grafana + Alerts', sub: 'Live Dashboards · Email/Webhook' }
    ],
    footer: 'Multi-VM telemetry · Critical threshold alerts · Unified visibility'
  },
  'finops-platform': {
    header: 'BLUEPRINT: AZURE FINOPS & COST OPTIMIZATION',
    badge: 'COST GOVERNANCE',
    topTitle: 'Azure Cost Management + Python / CLI + Power BI',
    topSub: 'Automated unused resource audit & budget threshold alerts',
    boxes: [
      { title: 'Usage & Tag Audit', sub: 'Python · Azure CLI Scripts' },
      { title: 'Idle Resource Scan', sub: 'Orphaned Disks · Unused IPs' },
      { title: 'Budgets & Power BI', sub: 'Chargeback · Cost Reports' }
    ],
    footer: 'Mandatory tagging enforcement · Scheduled budget alerts · Monthly reports'
  },
  'backup-dr': {
    header: 'BLUEPRINT: AZURE BACKUP & DR AUTOMATION',
    badge: 'RESILIENCE',
    topTitle: 'Recovery Services Vault + Terraform + PowerShell DR',
    topSub: 'Automated VM snapshots, retention policies & restore verification',
    boxes: [
      { title: 'Terraform Policies', sub: 'Daily Vault Schedules' },
      { title: 'Azure Backup Vault', sub: 'App-Consistent Snapshots' },
      { title: 'PowerShell Restore Test', sub: 'DR Drill & Runbook Logs' }
    ],
    footer: 'Automated daily backups · Tested recovery points · Documented DR runbooks'
  },
  'blue-green': {
    header: 'BLUEPRINT: ZERO-DOWNTIME BLUE-GREEN DEPLOYMENT',
    badge: 'RELEASE SAFETY',
    topTitle: 'Azure DevOps + Helm + Kubernetes Ingress Switch',
    topSub: 'Traffic stays on Blue while Green passes probes, then switches cleanly',
    boxes: [
      { title: 'Blue (Live v1.0)', sub: 'Serving Production Traffic' },
      { title: 'Green (Stage v1.1)', sub: 'Docker · Readiness Probes' },
      { title: 'Auto Switch / Rollback', sub: 'Zero-Downtime Ingress Cutover' }
    ],
    footer: 'Rolling & Blue-Green parity · Instant rollback on health check failure'
  },
  'governance-policy': {
    header: 'BLUEPRINT: AZURE GOVERNANCE & POLICY COMPLIANCE',
    badge: 'GUARDRAILS',
    topTitle: 'Azure Policy Initiatives + RBAC + Managed Identity',
    topSub: 'Enforces mandatory tags, allowed regions, and least privilege',
    boxes: [
      { title: 'Region & SKU Policy', sub: 'Restrict Allowed Regions' },
      { title: 'Tag Enforcement', sub: 'Require Owner / CostCenter' },
      { title: 'RBAC & Reports', sub: 'Terraform + PowerShell Audit' }
    ],
    footer: 'Preventative cloud guardrails · Automated compliance scoring'
  },
  'gitops-argocd': {
    header: 'BLUEPRINT: GITOPS INFRA & APP DELIVERY (ARGO CD)',
    badge: 'STUDY & LAB',
    topTitle: 'GitHub Single Source of Truth -> Argo CD -> Kubernetes',
    topSub: 'Automated sync loop with drift detection & Git-revert rollback',
    boxes: [
      { title: 'GitHub Manifests', sub: 'Helm Charts · PR Review' },
      { title: 'Argo CD Controller', sub: 'Auto-Sync · Drift Detection' },
      { title: 'Kubernetes Workloads', sub: 'Declarative App Rollback' }
    ],
    footer: 'Git-driven deployments · Zero manual kubectl drift · Revision history'
  },
  'patch-mgmt': {
    header: 'BLUEPRINT: AUTOMATED AZURE VM PATCH MANAGEMENT',
    badge: 'OPS AUTOMATION',
    topTitle: 'Azure Update Manager + Maintenance Windows + Automation',
    topSub: 'Discovers outdated VMs and patches safely on approved schedules',
    boxes: [
      { title: 'Vulnerability Scan', sub: 'Discover Outdated Windows/Linux' },
      { title: 'Maintenance Window', sub: 'Azure Automation Schedule' },
      { title: 'Compliance Report', sub: 'PowerShell Alerts & Logs' }
    ],
    footer: 'Controlled reboot windows · Automated compliance notifications'
  },
  'self-service': {
    header: 'BLUEPRINT: SELF-SERVICE DEVOPS PLATFORM',
    badge: 'INTERNAL PORTAL',
    topTitle: 'React Portal -> Python Azure API -> Terraform CI/CD',
    topSub: 'Developers request pre-approved VM sizes & environments cleanly',
    boxes: [
      { title: 'React Self-Service UI', sub: 'Select VM SKU & Env' },
      { title: 'Python API + CI/CD', sub: 'Validate Quota -> Terraform' },
      { title: 'Status & TTL Cleanup', sub: 'Deploy Dashboard · Auto-Destroy' }
    ],
    footer: 'Guardrailed developer velocity · Automated TTL resource cleanup'
  }
};

export default function ArchitectureVisual({ type, imageSrc, title }) {
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  if (imageSrc) {
    return (
      <>
        <div className="arch-img-card">
          <img
            src={imageSrc}
            alt={title ? `${title} architecture diagram` : 'CloudOpsPro architecture diagram'}
            loading="lazy"
          />
          <button
            type="button"
            className="arch-zoom-btn"
            onClick={(e) => {
              e.stopPropagation();
              setZoomOpen(true);
            }}
            aria-label={`Expand ${title || 'architecture'} diagram`}
          >
            <Maximize2 size={13} /> Zoom Diagram
          </button>
        </div>

        {zoomOpen && (
          <div
            className="detail-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded architecture diagram"
            onClick={(e) => {
              e.stopPropagation();
              setZoomOpen(false);
            }}
          >
            <div className="diagram-lightbox" onClick={(e) => e.stopPropagation()}>
              <div className="diagram-lightbox-head">
                <span>{title || 'Architecture Diagram'}</span>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Close diagram preview"
                >
                  <X size={18} />
                </button>
              </div>
              <img
                src={imageSrc}
                alt={title ? `${title} architecture diagram` : 'CloudOpsPro architecture diagram'}
              />
            </div>
          </div>
        )}
      </>
    );
  }

  if (type === 'landing-zone') {
    return (
      <div className="diagram diagram-lz" aria-label="Hub and spoke 3-tier Azure architecture">
        <div className="diagram-header">
          <span>BLUEPRINT 01: HUB-AND-SPOKE 3-TIER LANDING ZONE</span>
          <span className="diagram-badge">ZERO-TRUST</span>
        </div>
        <div className="lz-top-node">
          <Shield size={15} />
          <span>Hub VNet (10.0.0.0/16) · App Gateway + Azure Firewall + Bastion</span>
        </div>
        <div className="lz-connector-v" />
        <div className="lz-hub-box">
          <div className="lz-box-title">
            <Network size={13} />
            <span>Spoke VNet (10.1.0.0/16) · VNet Peering + NSGs + NAT Gateway</span>
          </div>
          <div className="lz-spokes">
            <div className="lz-spoke">
              <Layers size={14} />
              <strong>Web Tier</strong>
              <span>10.1.1.0/24</span>
            </div>
            <div className="lz-spoke">
              <Server size={14} />
              <strong>App Tier</strong>
              <span>10.1.2.0/24</span>
            </div>
            <div className="lz-spoke">
              <Database size={14} />
              <strong>Database Tier</strong>
              <span>10.1.3.0/24</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'axion-telemetry') {
    return (
      <div className="diagram diagram-axion" aria-label="Axion Telemetry and NextOps one-click architecture">
        <div className="diagram-header">
          <span>BLUEPRINT 02: AXION TELEMETRY &amp; NEXTOPS ONE-CLICK CD</span>
          <span className="diagram-badge is-green">FULL-STACK CD</span>
        </div>
        <div className="axion-flow">
          <div className="axion-node">
            <Globe size={15} />
            <div>
              <strong>nextops-dashboard</strong>
              <span>React + Vite + Nginx</span>
            </div>
          </div>
          <div className="axion-arrow" aria-hidden="true">→</div>
          <div className="axion-node">
            <Cpu size={15} />
            <div>
              <strong>nextops-ingestion</strong>
              <span>FastAPI + Query API</span>
            </div>
          </div>
          <div className="axion-arrow" aria-hidden="true">→</div>
          <div className="axion-node">
            <Database size={15} />
            <div>
              <strong>nextops-database</strong>
              <span>Azure PostgreSQL Flex</span>
            </div>
          </div>
        </div>
        <div className="pipe-meta-bar">
          <span><Terminal size={12} /> Terraform Preprod/Prod IaC</span>
          <span>Automated SQL Migrations + Rollback</span>
        </div>
      </div>
    );
  }

  if (type === 'pipeline') {
    const stages = [
      { icon: GitCommit, name: 'Branch/PR', meta: 'fmt + TFLint' },
      { icon: ShieldCheck, name: 'DevSecOps', meta: 'tfsec + Trivy' },
      { icon: Lock, name: 'Secrets', meta: 'TruffleHog' },
      { icon: CheckCircle2, name: 'Preprod', meta: 'Apply + Test' },
      { icon: Cloud, name: 'Production', meta: 'Gated Apply' }
    ];

    return (
      <div className="diagram diagram-pipe" aria-label="Automated Terraform and DevSecOps CI/CD stages">
        <div className="diagram-header">
          <span>BLUEPRINT 03: TERRAFORM &amp; DEVSECOPS CI/CD</span>
          <span className="diagram-badge is-green">GATES ACTIVE</span>
        </div>
        <div className="pipe-track">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <React.Fragment key={stage.name}>
                <div className="pipe-node">
                  <div className="pipe-icon">
                    <Icon size={15} />
                  </div>
                  <strong>{stage.name}</strong>
                  <span>{stage.meta}</span>
                </div>
                {idx < stages.length - 1 && <div className="pipe-arrow" aria-hidden="true" />}
              </React.Fragment>
            );
          })}
        </div>
        <div className="pipe-meta-bar">
          <span>
            <Terminal size={12} /> Azure Storage Remote State + Blob Versioning
          </span>
          <span>Super-Linter &amp; Terratest</span>
        </div>
      </div>
    );
  }

  if (type === 'docker-vm') {
    return (
      <div className="diagram diagram-docker" aria-label="Docker container deployment on Azure Linux VM">
        <div className="diagram-header">
          <span>BLUEPRINT 04: DOCKER + NGINX ON AZURE LINUX VM</span>
          <span className="diagram-badge is-green">PORT 80/443</span>
        </div>
        <div className="aks-grid">
          <div className="aks-ingress">
            <Globe size={15} />
            <div>
              <strong>Browser Request → Azure NSG (Allow TCP 80/443)</strong>
              <span>SSH / Admin isolated via Bastion / Key Auth</span>
            </div>
          </div>
          <div className="aks-pods">
            <div className="aks-pod">
              <Server size={13} />
              <span>Azure Ubuntu VM</span>
            </div>
            <div className="aks-pod">
              <Box size={13} />
              <span>Docker (-p 80:80)</span>
            </div>
            <div className="aks-pod">
              <Layers size={13} />
              <span>Nginx Alpine</span>
            </div>
          </div>
          <div className="aks-telemetry">
            <KeyRound size={14} />
            <span>Multi-stage Dockerfile · --restart unless-stopped · Local Docker Desktop parity</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'azure-migration') {
    return (
      <div className="diagram diagram-lz" aria-label="On-Premises VMware ESXi to Azure Hub-Spoke migration">
        <div className="diagram-header">
          <span>BLUEPRINT: ON-PREM (20 VMS) → AZURE CLOUD MIGRATION</span>
          <span className="diagram-badge">PORTFOLIO LAB</span>
        </div>
        <div className="lz-top-node">
          <Server size={15} />
          <span>On-Prem VMware ESXi · Cisco Firewall · AD DS · Web / App / SQL (20 Servers)</span>
        </div>
        <div className="lz-arrow-down" aria-hidden="true">
          ↓ Site-to-Site VPN Gateway · Azure Migrate Replication ↓
        </div>
        <div className="lz-subnets">
          <div className="lz-box">
            <Shield size={14} />
            <strong>Hub VNet (10.0.0.0/16)</strong>
            <span>Firewall · Bastion · VPN</span>
          </div>
          <div className="lz-box">
            <Layers size={14} />
            <strong>Dev Spoke (10.1.0.0/16)</strong>
            <span>Dev / QA / Testing Tiers</span>
          </div>
          <div className="lz-box">
            <Database size={14} />
            <strong>Prod Spoke (10.2.0.0/16)</strong>
            <span>App GW · VMs · Azure SQL</span>
          </div>
        </div>
        <div className="aks-telemetry">
          <ShieldCheck size={14} />
          <span>Terraform Modules · GitHub Actions + tfsec/Checkov · Azure Backup &amp; Monitor</span>
        </div>
      </div>
    );
  }

  if (BLUEPRINT_DIAGRAMS[type]) {
    const bp = BLUEPRINT_DIAGRAMS[type];
    return (
      <div className="diagram diagram-lz" aria-label={bp.topTitle}>
        <div className="diagram-header">
          <span>{bp.header}</span>
          <span className="diagram-badge">{bp.badge}</span>
        </div>
        <div className="lz-top-node">
          <Cloud size={15} />
          <span>{bp.topTitle} · {bp.topSub}</span>
        </div>
        <div className="lz-arrow-down" aria-hidden="true">
          ↓ {bp.badge} ARCHITECTURE FLOW ↓
        </div>
        <div className="lz-subnets">
          {bp.boxes.map((box) => (
            <div className="lz-box" key={box.title}>
              <Layers size={14} />
              <strong>{box.title}</strong>
              <span>{box.sub}</span>
            </div>
          ))}
        </div>
        <div className="aks-telemetry">
          <Activity size={14} />
          <span>{bp.footer}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="diagram diagram-aks" aria-label="Kubernetes, AKS, Helm, Argo CD and observability concepts">
      <div className="diagram-header">
        <span>BLUEPRINT 05: K8S · AKS · GITOPS · MONITORING</span>
        <span className="diagram-badge">STUDY &amp; LAB</span>
      </div>
      <div className="aks-grid">
        <div className="aks-ingress">
          <Cloud size={15} />
          <div>
            <strong>Kubernetes Service / Ingress → Deployment Replicas</strong>
            <span>Templated via Helm · Synced via Argo CD GitOps concepts</span>
          </div>
        </div>
        <div className="aks-pods">
          <div className="aks-pod">
            <Box size={13} />
            <span>Pod (app-01)</span>
          </div>
          <div className="aks-pod">
            <Box size={13} />
            <span>Pod (app-02)</span>
          </div>
          <div className="aks-pod">
            <Server size={13} />
            <span>Ansible Host Ops</span>
          </div>
        </div>
        <div className="aks-telemetry">
          <Activity size={14} />
          <span>Prometheus Scrape Targets · Grafana Dashboards</span>
        </div>
      </div>
    </div>
  );
}
