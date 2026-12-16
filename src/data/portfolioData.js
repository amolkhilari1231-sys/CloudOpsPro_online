import profile from '../content/profile.json';
import tasksData from '../content/tasks.json';
import projectsData from '../content/projects.json';
import journalData from '../content/journal.json';
import toolsData from '../content/tools.json';

export const PROFILE = profile;
export const CONTACT_EMAIL = profile.email;

export const SITE_CONFIG = {
  brand: profile.brand,
  ownerName: profile.ownerName,
  domain: profile.domain,
  role: profile.role,
  email: profile.email,
  phone: profile.phone,
  phoneHref: profile.phoneHref,
  githubUrl: profile.githubUrl,
  linkedinUrl: profile.linkedinUrl
};

export const tasks = tasksData;
export const projects = projectsData;
export const journalEntries = journalData;
export const tools = toolsData;

export function findTool(idOrName) {
  if (!idOrName) return null;
  const key = idOrName.trim().toLowerCase();
  return (
    tools.find((t) => t.id.toLowerCase() === key) ||
    tools.find((t) => t.name.toLowerCase() === key) ||
    tools.find((t) => (t.aliases || []).some((a) => a.toLowerCase() === key)) ||
    tools.find(
      (t) =>
        t.name.toLowerCase().includes(key) ||
        (t.aliases || []).some((a) => a.toLowerCase().includes(key))
    ) ||
    null
  );
}

export const taskCategories = [
  'All',
  'Azure',
  'Terraform',
  'CI/CD',
  'DevSecOps',
  'Docker',
  'Linux & K8s'
];

export const engineeringStandards = [
  { label: 'Cloud & IT', value: '~5 Years IT', detail: 'IT Ops, Azure Cloud & DevOps' },
  { label: 'IaC Practice', value: 'Modular HCL', detail: 'Root/Child + Blob Versioning' },
  { label: 'DevSecOps Gate', value: '6+ Scanners', detail: 'tfsec, Trivy, TFLint, TruffleHog' },
  { label: 'GitHub Labs', value: '22 Repos', detail: 'Axion, Landing Zones & Modules' }
];

export const services = [
  {
    id: 'azure-landing-zone',
    num: '01',
    title: 'Azure Cloud Infrastructure',
    desc: 'Hub-and-Spoke Azure Landing Zones with Resource Groups, segmented VNets, NSGs, Azure Firewall, NAT Gateway, Application Gateway, and Azure Bastion.',
    tools: ['VNet & Subnets', 'NSG & Firewall', 'NAT & App GW', 'Azure Bastion'],
    deliverable: 'Segmented 3-tier Azure network & compute foundation',
    idealFor: 'Teams setting up structured Azure environments or migrating off flat networks.',
    typicalDuration: '1–3 Weeks',
    checklist: [
      'Resource Group governance and non-overlapping VNet/Subnet CIDR allocation',
      'Frontend, Backend, and Database subnet isolation with scoped NSG rules',
      'Application Gateway ingress, NAT Gateway egress, and Azure Firewall inspection',
      'Azure Bastion for secure browser SSH/RDP access without public VM IPs'
    ]
  },
  {
    id: 'terraform-iac',
    num: '02',
    title: 'Terraform & IaC Automation',
    desc: 'Reusable root and child Terraform modules with variables, outputs, .tfvars, Azure Storage remote state, Blob Versioning, and CI/CD automation.',
    tools: ['Root/Child Modules', 'Azure Backend', 'Blob Versioning', 'tfvars'],
    deliverable: 'Repeatable, version-controlled infrastructure repositories',
    idealFor: 'Organizations replacing manual portal clicks with auditable Terraform code.',
    typicalDuration: '1–2 Weeks',
    checklist: [
      'Modular child components wired cleanly from Preprod/Prod root compositions',
      'Azure Storage Account remote backend with lease locking and Blob Versioning',
      'Automated terraform fmt, validate, TFLint, and tfsec checks in pull requests',
      'Clear README runbooks and input/output documentation for team handoff'
    ]
  },
  {
    id: 'cicd-pipelines',
    num: '03',
    title: 'CI/CD Pipeline Implementation',
    desc: 'Multi-stage YAML pipelines in Azure DevOps and GitHub Actions with Git branching strategies, Preprod automation, and approval-gated Production releases.',
    tools: ['Azure DevOps', 'GitHub Actions', 'Preprod/Prod', 'Git Branching'],
    deliverable: 'Automated build, validation, and environment release workflows',
    idealFor: 'Teams aiming to standardize deployments from feature branches to production.',
    typicalDuration: '1–2 Weeks',
    checklist: [
      'Structured Git branching strategy (feature -> preprod -> main) with PR checks',
      'Multi-stage YAML pipelines separating validation, Preprod, and Production',
      'Automated Terraform plan previews and environment approval gates',
      'Consistent build & deployment scripts portable across runners'
    ]
  },
  {
    id: 'devsecops',
    num: '04',
    title: 'DevSecOps & Quality Gates',
    desc: 'Shift-left security scanning integrated into CI pipelines using tfsec, TFLint, Trivy, TruffleHog secret detection, Super-Linter, and Terratest.',
    tools: ['tfsec & TFLint', 'Trivy', 'TruffleHog', 'Super-Linter & Terratest'],
    deliverable: 'Automated security & code quality gates on every PR',
    idealFor: 'Teams tightening security hygiene across IaC, containers, and source repos.',
    typicalDuration: '1–2 Weeks',
    checklist: [
      'TruffleHog secret scanning preventing credentials from entering Git history',
      'TFLint + tfsec + Trivy checks catching misconfigurations and CVEs early',
      'Super-Linter enforcing consistent HCL, YAML, JSON, and Shell standards',
      'Go-based Terratest verification for critical infrastructure modules'
    ]
  },
  {
    id: 'docker-vm',
    num: '05',
    title: 'Docker & Azure VM Hosting',
    desc: 'Multi-stage Dockerfiles, local verification in Docker Desktop, Nginx reverse proxy containers, port mapping, and deployment onto Azure Linux VMs.',
    tools: ['Docker Desktop', 'Dockerfile', 'Nginx', 'Azure Linux VM'],
    deliverable: 'Containerized web applications running reliably in the cloud',
    idealFor: 'Teams containerizing web apps/APIs for clean, reproducible VM deployments.',
    typicalDuration: '1–2 Weeks',
    checklist: [
      'Multi-stage Dockerfile optimization with .dockerignore and minimal base images',
      'Local port mapping and Nginx routing validation in Docker Desktop',
      'Docker Engine & systemd auto-restart setup on Azure Linux VMs',
      'Scoped Azure NSG firewall rules with end-to-end browser verification'
    ]
  },
  {
    id: 'sysadmin-ops',
    num: '06',
    title: 'Linux, Windows & Monitoring Ops',
    desc: 'Practical Linux & Windows Server administration, Ansible configuration playbooks, and Prometheus + Grafana observability setups.',
    tools: ['Linux & Windows', 'Ansible', 'Prometheus', 'Grafana'],
    deliverable: 'Hardened servers, automated config, and live host telemetry',
    idealFor: 'Environments needing stable OS operations, configuration automation, and metrics.',
    typicalDuration: '1–3 Weeks',
    checklist: [
      'Linux systemd, SSH key hardening, firewall rules, and disk/network diagnostics',
      'Windows Server administration, PowerShell automation, and service health checks',
      'Idempotent Ansible playbooks for consistent package and Nginx setup',
      'Prometheus exporters and Grafana dashboards for CPU, memory, and uptime'
    ]
  }
];

export const techCategories = [
  { id: 'all', label: 'All Stack' },
  { id: 'cloud', label: 'Azure & Network' },
  { id: 'iac', label: 'Terraform & Ops' },
  { id: 'cicd', label: 'CI/CD & Docker' },
  { id: 'sec', label: 'DevSecOps, AI & K8s' }
];

export const techStack = [
  { name: 'Microsoft Azure', toolId: 'azure-cloud', category: 'cloud', track: 'Hands-On', role: 'Resource Groups, VMs, Storage Accounts, Bastion, Landing Zones' },
  { name: 'Azure Networking & Gateways', toolId: 'azure-networking', category: 'cloud', track: 'Hands-On', role: 'VNet/Subnets, NSGs, Azure Firewall, NAT Gateway, App Gateway, Hub-Spoke' },
  { name: 'Terraform', toolId: 'terraform', category: 'iac', track: 'Hands-On', role: 'Root/Child Modules, tfvars, Azure Storage Backend & Blob Versioning' },
  { name: 'Linux, Windows & Ansible', toolId: 'linux-windows-ansible', category: 'iac', track: 'Hands-On (~5 yrs IT)', role: 'systemd, SSH, UFW, PowerShell, Ansible playbooks, troubleshooting' },
  { name: 'Azure DevOps & GitHub Actions', toolId: 'cicd-pipelines', category: 'cicd', track: 'Hands-On', role: 'Multi-stage YAML, Preprod/Prod gates, Git branching, Terraform CI/CD' },
  { name: 'Docker & Nginx', toolId: 'docker-nginx', category: 'cicd', track: 'Hands-On', role: 'Docker Desktop, multi-stage Dockerfiles, port mapping, Azure Linux VM deploy' },
  { name: 'tfsec & TFLint', toolId: 'tfsec-tflint', category: 'sec', track: 'Hands-On Lab', role: 'IaC security scanning & Azure linter rules before provisioning' },
  { name: 'Trivy & TruffleHog', toolId: 'trivy-trufflehog', category: 'sec', track: 'Hands-On Lab', role: 'Container CVE gating & commit-level secret detection' },
  { name: 'Super-Linter & Terratest', toolId: 'superlinter-terratest', category: 'sec', track: 'Hands-On Lab', role: 'Multi-language code quality & automated Go infra tests' },
  { name: 'AIOps, MCP & RAG', toolId: 'aiops-mcp-rag', category: 'sec', track: 'Labs & Experiments', role: 'MCP tooling, RAG runbook matching & FastAPI telemetry services' },
  { name: 'Prometheus & Grafana', toolId: 'prometheus-grafana', category: 'sec', track: 'Personal Lab', role: 'Host/container metrics scraping and operational dashboards' },
  { name: 'Kubernetes, AKS, Helm & Argo CD', toolId: 'k8s-aks-helm-argocd', category: 'sec', track: 'Conceptual Study', role: 'Pods, Deployments, Services, Helm templating & GitOps workflows' }
];

export const workflowPhases = [
  {
    step: '01',
    phase: 'Audit & Architect',
    desc: 'Review workloads, CIDR layout, NSG/firewall boundaries, and OS requirements. Produce clear architecture diagrams before touching cloud resources.'
  },
  {
    step: '02',
    phase: 'Codify with Terraform',
    desc: 'Build modular root and child Terraform configurations backed by versioned Azure Storage remote state and strict variable validation.'
  },
  {
    step: '03',
    phase: 'Automate & Scan',
    desc: 'Wire Azure DevOps or GitHub Actions pipelines with TFLint, tfsec, Trivy, TruffleHog, Super-Linter, and Preprod-to-Prod gates.'
  },
  {
    step: '04',
    phase: 'Deploy, Monitor & Handover',
    desc: 'Verify Docker/VM or 3-tier connectivity end-to-end, attach monitoring & troubleshooting runbooks, and document everything cleanly.'
  }
];
