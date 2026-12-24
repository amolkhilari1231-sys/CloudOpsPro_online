export const migrationOverview = {
  projectLabel: 'PORTFOLIO LAB · SIMULATED ENTERPRISE MIGRATION',
  title: 'On-Premises Data Center to Microsoft Azure Cloud Migration',
  businessScenario:
    'A mid-sized manufacturing enterprise operates a 20-server on-premises VMware ESXi data center behind a Cisco hardware firewall and core switch. Aging hardware, manual provisioning, single-site downtime risk, and slow Dev/QA environment setup prompted a structured migration blueprint to a Microsoft Azure Hub-Spoke Landing Zone.',
  existingHighlights: [
    'VMware ESXi Virtualization Host Cluster',
    'Cisco ASA Firewall & Core L3 Switch (LAN / WAN)',
    '2 Windows Active Directory Domain Controllers (AD DS)',
    '2 Web Servers + 2 Application Servers + 2 SQL Database Servers',
    '1 Shared File Server + Dev, QA, Testing & Production Servers (20 Total)'
  ],
  objectives: [
    'Migrate all 20 workloads systematically with minimal cutover downtime',
    'Provision an automated Azure Hub-Spoke Landing Zone via Terraform',
    'Eliminate public VM RDP/SSH exposure using Azure Firewall, NSGs & Azure Bastion',
    'Modernize SQL/App tiers using Rehost, Replatform, and selective Refactor waves',
    'Configure centralized Azure Monitor, Log Analytics, Azure Backup, and RBAC',
    'Optimize compute and storage costs via right-sizing and Azure Hybrid Benefit concepts'
  ],
  expectedOutcomes: [
    'Zero single-point-of-failure data center hardware lock-in',
    'Repeatable Dev / QA / Prod environments delivered via CI/CD approval gates',
    'Private hybrid AD/App connectivity across Site-to-Site VPN Gateway'
  ]
};

export const onPremNodeDetails = {
  wan: {
    id: 'wan',
    title: 'Corporate WAN / Internet Uplink',
    layer: 'Perimeter Connectivity',
    summary: 'Dual-ISP corporate WAN & site-to-site office links terminating into the on-premises Cisco perimeter firewall.',
    specs: ['Public Static IPs + Corporate MPLS/WAN', 'Routes external user web traffic & branch office users'],
    migrationAction: 'Transitions ingress to Azure Application Gateway (WAF) and hybrid office routing to Azure VPN Gateway.'
  },
  ciscoFw: {
    id: 'ciscoFw',
    title: 'Cisco Firewall & Core Switch',
    layer: 'Network & VLAN Core',
    summary: 'Hardware perimeter firewall and core Layer-3 switch managing internal VLANs (`192.168.10.0/24` – `192.168.40.0/24`).',
    specs: ['VLAN 10: Identity/Core', 'VLAN 20: Web/DMZ', 'VLAN 30: App/Data', 'VLAN 40: Dev/QA'],
    migrationAction: 'Mapped to Azure Hub VNet (`10.0.0.0/16`) with Azure Firewall, UDRs, and subnet NSGs.'
  },
  esxi: {
    id: 'esxi',
    title: 'VMware ESXi Virtualization Cluster',
    layer: 'Compute Hypervisor (20 VMs)',
    summary: 'Physical host cluster running 20 virtual machines across Identity, Web, App, SQL DB, File, and Non-Prod roles.',
    specs: ['vCenter Appliance managing 20 VMs', 'Connected to shared SAN storage'],
    migrationAction: 'Assessed & replicated via Azure Migrate Appliance (agentless VMware replication) into Azure VMs & PaaS.'
  },
  adDs: {
    id: 'adDs',
    title: 'Windows Domain Controllers (2 VMs)',
    layer: 'Identity & DNS (AD DS)',
    summary: '`ONPREM-DC-01` and `ONPREM-DC-02` providing Active Directory Domain Services, Group Policy, and internal DNS.',
    specs: ['Windows Server 2019 / 2022', 'Primary & Secondary DNS + Kerberos auth'],
    migrationAction: 'Wave 1: Rehosted/extended into Azure + integrated with Microsoft Entra ID (Entra Connect).'
  },
  webTier: {
    id: 'webTier',
    title: 'Web & File Servers (3 VMs)',
    layer: 'Presentation & Shared Files',
    summary: '2 Web Servers (`ONPREM-WEB-01/02`) serving ERP/Portal UI plus 1 File Server (`ONPREM-FILE-01`) holding CAD/quality docs.',
    specs: ['IIS / Nginx frontends', 'SMB shared storage on File Server'],
    migrationAction: 'Web VMs placed behind Application Gateway WAF & Azure Load Balancer; File Server replatformed to Azure Files.'
  },
  appData: {
    id: 'appData',
    title: 'Application & SQL Database Servers (4 VMs)',
    layer: 'Business Logic & Data',
    summary: '2 Application Servers (`ONPREM-APP-01/02`) and 2 SQL Database Servers (`ONPREM-SQL-01/02`) running production ERP/MES.',
    specs: ['Always-On / Primary + Reporting SQL', 'Heavy internal east-west DB queries'],
    migrationAction: 'App Servers Rehosted/Replatformed; SQL Databases migrated to Azure SQL Database / Managed VM with Private Endpoints.'
  },
  nonProd: {
    id: 'nonProd',
    title: 'Dev, QA, Testing & Prod Auxiliary VMs (11 VMs)',
    layer: 'Multi-Environment Workloads',
    summary: 'Includes Dev (3 VMs), QA (2 VMs), Testing (1 VM), and Production worker/reporting/monitoring nodes (5 VMs).',
    specs: ['Separated across Wave 2 (Dev/QA) & Wave 4 (Prod)', 'Right-sized using Azure Migrate sizing data'],
    migrationAction: 'Dev/QA migrated into Dev Spoke VNet (`10.1.0.0/16`); Production nodes migrated into Prod Spoke VNet (`10.2.0.0/16`).'
  }
};

export const azureNodeDetails = {
  hub: {
    id: 'hub',
    title: 'Hub VNet (10.0.0.0/16) · Connectivity & Security RG',
    layer: 'Central Transit & Inspection',
    summary: 'Central Azure VNet inside `rg-connectivity` and `rg-hub-security` hosting shared Firewall, Bastion, and VPN Gateway.',
    components: ['Azure Firewall (`10.0.1.0/26`)', 'Azure Bastion (`10.0.2.0/26`)', 'VPN Gateway (`10.0.3.0/27`)'],
    trafficFlow: 'All Spoke egress (`0.0.0.0/0`) and hybrid on-prem traffic pass through Azure Firewall via User Defined Routes (UDRs).'
  },
  devSpoke: {
    id: 'devSpoke',
    title: 'Dev Spoke VNet (10.1.0.0/16) · Workload RG',
    layer: 'Non-Production Environment',
    summary: 'Isolated Spoke peered to Hub (`Dev <-> Hub`) hosting migrated Dev, QA, and Testing servers behind strict NSGs.',
    components: ['Web Subnet (`10.1.1.0/24`)', 'App Subnet (`10.1.2.0/24`)', 'Data Subnet (`10.1.3.0/24`)'],
    trafficFlow: 'No direct peering to Production Spoke VNet; developers access VMs securely via Hub Azure Bastion.'
  },
  prodSpoke: {
    id: 'prodSpoke',
    title: 'Production Spoke VNet (10.2.0.0/16) · Production RG',
    layer: 'Three-Tier Production Workloads',
    summary: 'Isolated Production Spoke peered to Hub hosting AD DCs, Application Gateway WAF, Internal Load Balancer, VMs, and Azure SQL.',
    components: [
      'App Gateway + Load Balancer (`10.2.1.0/24`)',
      'Azure VMs — Web/App/DCs (`10.2.2.0/24`)',
      'Azure SQL Database Private Endpoint (`10.2.3.0/24`)'
    ],
    trafficFlow: 'Ingress enters Application Gateway (WAF) -> Internal Load Balancer -> Backend VMs -> Private Endpoint Azure SQL.'
  },
  securityGovernance: {
    id: 'securityGovernance',
    title: 'Identity, Secrets & Governance Layer',
    layer: 'Entra ID · Key Vault · NSGs · RBAC',
    summary: 'Cross-subscription security plane built inside `rg-management` and `rg-hub-security` governing every tier.',
    components: ['Microsoft Entra ID & RBAC', 'Azure Key Vault (Secrets & Certs)', 'Subnet NSGs on every tier'],
    trafficFlow: 'Applications use Managed Identity to read connection strings from Key Vault—zero passwords in config files.'
  },
  opsContinuity: {
    id: 'opsContinuity',
    title: 'Storage, Backup & Observability Layer',
    layer: 'Azure Storage · Backup · Monitor · Log Analytics',
    summary: 'Replaces legacy SAN file shares and manual server checks with managed Azure Files, Recovery Services Vault, and Azure Monitor.',
    components: ['Azure Storage (Files + Diagnostics)', 'Azure Backup (Recovery Vault)', 'Azure Monitor + Log Analytics'],
    trafficFlow: 'VMs, Firewall, NSG Flow Logs, and SQL send telemetry continuously to Log Analytics for proactive alerting.'
  }
};

export const migrationPhases = [
  {
    phase: 'Phase 01',
    title: 'Discovery & Assessment',
    tools: ['Azure Migrate', 'Dependency Analysis', 'VMware Collector'],
    summary: 'Deploy Azure Migrate OVA appliance on VMware ESXi to inventory all 20 servers, CPU/RAM utilization, disk IOPS, and TCP dependencies.',
    actions: [
      'Map dependencies between Web, App, SQL, and Domain Controllers',
      'Right-size over-provisioned VMs and estimate monthly Azure costs',
      'Classify each server into Rehost, Replatform, or Refactor waves'
    ],
    deliverable: 'Approved 20-server wave plan & non-overlapping Azure CIDR sheet'
  },
  {
    phase: 'Phase 02',
    title: 'Azure Landing Zone Setup',
    tools: ['Microsoft Entra ID', 'Azure RBAC', 'Azure Policy'],
    summary: 'Configure Azure Subscription structure, Management/Connectivity/Dev/Prod Resource Groups, Entra ID RBAC, and baseline guardrails.',
    actions: [
      'Create `rg-management`, `rg-connectivity`, `rg-hub-security`, `rg-dev`, `rg-prod`',
      'Assign least-privilege RBAC groups for Infra, Security, and App teams',
      'Set up Azure Key Vault & Recovery Services Vault for backup readiness'
    ],
    deliverable: 'Compliant Azure Subscription foundation & RBAC matrix'
  },
  {
    phase: 'Phase 03',
    title: 'Network Connectivity Setup',
    tools: ['VPN Gateway', 'Azure Firewall', 'VNet Peering'],
    summary: 'Establish Site-to-Site IPSec VPN between the on-premises Cisco Firewall and Azure Hub VPN Gateway with private routing.',
    actions: [
      'Provision Hub VNet (`10.0.0.0/16`), Dev (`10.1.0.0/16`), and Prod (`10.2.0.0/16`)',
      'Establish IPSec VPN tunnel from Cisco ASA to Azure VPN Gateway',
      'Verify bidirectional ping/DNS between On-Premises LAN (`192.168.x.x`) and Hub'
    ],
    deliverable: 'Encrypted hybrid connectivity & Hub-Spoke peering active'
  },
  {
    phase: 'Phase 04',
    title: 'Terraform Infrastructure Provisioning',
    tools: ['Terraform', 'GitHub Actions', 'Azure Storage'],
    summary: 'Provision all VNets, Subnets, NSGs, Azure Firewall, Bastion, Load Balancers, VMs, and Azure SQL via modular Terraform pipelines.',
    actions: [
      'Initialize remote Terraform state in Azure Storage with locking',
      'Validate modules via `fmt`, `validate`, `tfsec`/`Checkov`, and `plan`',
      'Apply Dev first, then approve and apply Production Landing Zone'
    ],
    deliverable: 'Version-controlled, reproducible Azure target infrastructure'
  },
  {
    phase: 'Phase 05',
    title: 'Server Replication via Azure Migrate',
    tools: ['Azure Migrate', 'Storage Staging', 'Test Failover'],
    summary: 'Start continuous delta disk replication from VMware ESXi hosts to Azure Storage and verify boot health in an isolated test VNet.',
    actions: [
      'Replicate Wave 1 Domain Controllers and Wave 2 Dev/QA VMs',
      'Run non-disruptive Test Failover into an isolated sandbox subnet',
      'Verify Windows/Linux boot diagnostics, drivers, and NIC bindings'
    ],
    deliverable: 'Healthy replicated VM snapshots ready for wave cutover'
  },
  {
    phase: 'Phase 06',
    title: 'Application & Database Migration',
    tools: ['Azure SQL', 'Azure Files', 'Azure Load Balancer'],
    summary: 'Migrate SQL databases with minimal downtime (log shipping / DMS), sync file shares to Azure Files, and configure App Gateway WAF.',
    actions: [
      'Sync on-prem SQL Server databases to Azure SQL / Private Endpoint',
      'Replicate File Server shares into Azure Storage Files with AD auth',
      'Wire Web & App servers to Azure Key Vault using Managed Identity'
    ],
    deliverable: 'Databases, file shares, and app configs synced inside Azure'
  },
  {
    phase: 'Phase 07',
    title: 'Testing & Validation',
    tools: ['Azure Bastion', 'NSG Verify', 'UAT Suite'],
    summary: 'Validate end-to-end application workflows, firewall rules, WAF filtering, backup snapshots, and failover readiness before cutover.',
    actions: [
      'Run UAT tests across Dev/QA Spoke before approving Prod cutover',
      'Verify Bastion SSH/RDP access (zero Public IPs assigned to VMs)',
      'Confirm Frontend -> Backend -> SQL NSGs block unauthorized lateral ports'
    ],
    deliverable: 'Signed UAT & security verification sign-off'
  },
  {
    phase: 'Phase 08',
    title: 'Production Cutover',
    tools: ['DNS Cutover', 'Azure Migrate', 'Application Gateway'],
    summary: 'Execute planned maintenance window: stop on-prem writes, run final delta sync, promote Azure workloads, and switch DNS records.',
    actions: [
      'Lower DNS TTL 48 hours prior; place legacy portal in read-only briefly',
      'Execute final Azure Migrate delta sync & SQL cutover commit',
      'Point public/internal DNS to Azure Application Gateway & Internal LB'
    ],
    deliverable: 'Live Production traffic served cleanly from Azure Prod Spoke'
  },
  {
    phase: 'Phase 09',
    title: 'Post-Migration Monitoring',
    tools: ['Azure Monitor', 'Log Analytics', 'Azure Backup'],
    summary: 'Enable Azure Monitor Workbooks, Log Analytics KQL alerts, VM Insights, and daily Recovery Services Vault backup policies.',
    actions: [
      'Configure CPU, memory, SQL DTU, and App Gateway 5xx alert rules',
      'Schedule daily Azure Backup snapshots & geo-redundant retention',
      'Keep legacy ESXi VMs powered off in cold standby during burn-in week'
    ],
    deliverable: '24/7 telemetry dashboards & verified backup restore points'
  },
  {
    phase: 'Phase 10',
    title: 'Optimization & Documentation',
    tools: ['Azure Advisor', 'Cost Management', 'Runbooks'],
    summary: 'Right-size VMs based on 14-day metrics, schedule Dev/QA auto-shutdown, apply Reserved Instance plans, and hand over runbooks.',
    actions: [
      'Downsize underutilized VMs and configure Dev/QA auto-shutdown at 8 PM',
      'Enable Azure Hybrid Benefit on Windows/SQL workloads where licensed',
      'Deliver final architecture diagrams, Terraform docs, and DR runbooks'
    ],
    deliverable: 'Optimized run-state & complete DevOps handover documentation'
  }
];

export const migrationStrategies = [
  {
    title: 'Rehost (Lift & Shift)',
    badge: '12 Servers · Fast Track',
    desc: 'Moves VMs directly from VMware ESXi to Azure Virtual Machines using Azure Migrate without rewriting application code.',
    usedFor: 'Windows Domain Controllers, legacy App servers, ERP worker nodes, and Windows/Linux utilities.'
  },
  {
    title: 'Replatform (Lift & Optimize)',
    badge: '6 Servers · Managed PaaS',
    desc: 'Moves workloads onto managed Azure platform services with minimal app changes to eliminate OS & patching overhead.',
    usedFor: 'SQL Database servers -> Azure SQL Database; File Server -> Azure Storage Files; Web tier behind App Gateway.'
  },
  {
    title: 'Refactor (Selective Cloud-Native)',
    badge: '2 Servers · Modernized APIs',
    desc: 'Refactors stateless web/portal APIs to leverage Managed Identity, Key Vault secrets, and Load Balancer auto-scaling patterns.',
    usedFor: 'Customer Web Portal & REST API middleware upgraded for stateless scaling.'
  },
  {
    title: 'Hybrid Connectivity',
    badge: 'Site-to-Site IPSec VPN',
    desc: 'Connects on-prem Cisco ASA firewall to Azure Hub VPN Gateway so AD authentication, replication, and staged cutovers run smoothly.',
    usedFor: 'Zero disruption during Wave 1–4 transitions while factory branch users stay connected.'
  },
  {
    title: 'Phased Migration Waves',
    badge: '4 Controlled Waves',
    desc: 'Avoids risky "big bang" cutovers by grouping dependent servers into Wave 1 (Identity), Wave 2 (Dev/QA), Wave 3 (Web/App), and Wave 4 (Prod/SQL).',
    usedFor: 'Validates networking and tooling on non-prod servers long before touching Production.'
  },
  {
    title: 'Dependency Mapping',
    badge: 'Azure Migrate Agentless',
    desc: 'Inspects live TCP/UDP port traffic between servers to uncover hidden hardcoded IPs, reporting jobs, and shared file mounts.',
    usedFor: 'Ensures tightly coupled App + SQL pairs migrate together in the same wave.'
  },
  {
    title: 'Downtime Planning',
    badge: '< 30 Min Cutover Window',
    desc: 'Background Azure Migrate disk sync and SQL log shipping keep data 99.9% synced before the scheduled weekend maintenance cutover.',
    usedFor: 'Only the final delta sync + DNS switch requires a brief maintenance freeze.'
  },
  {
    title: 'Rollback Strategy',
    badge: 'Safe Fallback Plan',
    desc: 'Legacy VMware ESXi VMs stay powered off (not deleted) for 14 days post-cutover with DNS TTL kept at 60 seconds.',
    usedFor: 'If critical issues arise during cutover, DNS reverts to On-Premises within minutes.'
  }
];

export const terraformProjectTree = `terraform/
├── main.tf
├── variables.tf
├── outputs.tf
├── terraform.tfvars
├── environments/
│   ├── dev/
│   │   ├── main.tf
│   │   └── terraform.tfvars
│   ├── qa/
│   │   ├── main.tf
│   │   └── terraform.tfvars
│   └── prod/
│       ├── main.tf
│       └── terraform.tfvars
└── modules/
    ├── networking/          # Hub VNet, Spoke VNets, Subnets, VNet Peering
    ├── security/            # NSGs, Azure Firewall, Azure Bastion, Key Vault
    ├── virtual-machines/    # Web, App & DC Linux/Windows VMs + Managed Identity
    └── monitoring/          # Log Analytics Workspace, Diagnostic Settings, Alerts`;

export const terraformCodeFiles = [
  {
    id: 'rg-root',
    label: 'main.tf (Resource Groups & Root)',
    filename: 'terraform/main.tf',
    code: `terraform {
  required_version = ">= 1.6.0"
  backend "azurerm" {
    resource_group_name  = "rg-tfstate-mgmt"
    storage_account_name = "stcloudopsprostate"
    container_name       = "tfstate"
    key                  = "migration-landingzone.tfstate"
  }
}

resource "azurerm_resource_group" "management" {
  name     = "rg-migration-management"
  location = var.location
  tags     = var.common_tags
}

resource "azurerm_resource_group" "connectivity" {
  name     = "rg-migration-connectivity"
  location = var.location
  tags     = var.common_tags
}

resource "azurerm_resource_group" "prod_workloads" {
  name     = "rg-migration-prod"
  location = var.location
  tags     = var.common_tags
}`
  },
  {
    id: 'networking',
    label: 'modules/networking (VNets, Subnets, Peering)',
    filename: 'terraform/modules/networking/main.tf',
    code: `resource "azurerm_virtual_network" "hub" {
  name                = "vnet-hub-core"
  address_space       = ["10.0.0.0/16"]
  location            = var.location
  resource_group_name = var.connectivity_rg
}

resource "azurerm_subnet" "bastion" {
  name                 = "AzureBastionSubnet"
  resource_group_name  = var.connectivity_rg
  virtual_network_name = azurerm_virtual_network.hub.name
  address_prefixes     = ["10.0.2.0/26"]
}

resource "azurerm_virtual_network" "prod_spoke" {
  name                = "vnet-prod-spoke"
  address_space       = ["10.2.0.0/16"]
  location            = var.location
  resource_group_name = var.prod_rg
}

resource "azurerm_subnet" "prod_app" {
  name                 = "snet-prod-app"
  resource_group_name  = var.prod_rg
  virtual_network_name = azurerm_virtual_network.prod_spoke.name
  address_prefixes     = ["10.2.2.0/24"]
}

resource "azurerm_virtual_network_peering" "hub_to_prod" {
  name                      = "peer-hub-to-prod"
  resource_group_name       = var.connectivity_rg
  virtual_network_name      = azurerm_virtual_network.hub.name
  remote_virtual_network_id = azurerm_virtual_network.prod_spoke.id
  allow_gateway_transit     = true
}`
  },
  {
    id: 'security',
    label: 'modules/security (NSGs & Azure Bastion)',
    filename: 'terraform/modules/security/main.tf',
    code: `resource "azurerm_network_security_group" "app_nsg" {
  name                = "nsg-prod-app-tier"
  location            = var.location
  resource_group_name = var.prod_rg

  security_rule {
    name                       = "Allow-Web-To-App-HTTPS"
    priority                   = 100
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "Tcp"
    source_port_range          = "*"
    destination_port_range     = "443"
    source_address_prefix      = "10.2.1.0/24"
    destination_address_prefix = "10.2.2.0/24"
  }
}

resource "azurerm_public_ip" "bastion_pip" {
  name                = "pip-azure-bastion"
  location            = var.location
  resource_group_name = var.connectivity_rg
  allocation_method   = "Static"
  sku                 = "Standard"
}

resource "azurerm_bastion_host" "hub_bastion" {
  name                = "bas-hub-core"
  location            = var.location
  resource_group_name = var.connectivity_rg

  ip_configuration {
    name                 = "bastion-ipcfg"
    subnet_id            = var.bastion_subnet_id
    public_ip_address_id = azurerm_public_ip.bastion_pip.id
  }
}`
  },
  {
    id: 'vms',
    label: 'modules/virtual-machines (Private VMs)',
    filename: 'terraform/modules/virtual-machines/main.tf',
    code: `resource "azurerm_network_interface" "app_nic" {
  name                = "nic-prod-app-01"
  location            = var.location
  resource_group_name = var.prod_rg

  ip_configuration {
    name                          = "internal"
    subnet_id                     = var.prod_app_subnet_id
    private_ip_address_allocation = "Dynamic"
  }
}

resource "azurerm_linux_virtual_machine" "app_vm" {
  name                = "vm-prod-app-01"
  resource_group_name = var.prod_rg
  location            = var.location
  size                = "Standard_D4s_v5"
  admin_username      = var.admin_username
  network_interface_ids = [azurerm_network_interface.app_nic.id]

  identity {
    type = "SystemAssigned"
  }

  os_disk {
    caching              = "ReadWrite"
    storage_account_type = "Premium_LRS"
  }

  source_image_reference {
    publisher = "Canonical"
    offer     = "0001-com-ubuntu-server-jammy"
    sku       = "22_04-lts"
    version   = "latest"
  }
}`
  },
  {
    id: 'monitoring',
    label: 'modules/monitoring (Log Analytics & Monitor)',
    filename: 'terraform/modules/monitoring/main.tf',
    code: `resource "azurerm_log_analytics_workspace" "central" {
  name                = "law-cloudops-central"
  location            = var.location
  resource_group_name = var.management_rg
  sku                 = "PerGB2018"
  retention_in_days   = 30
}

resource "azurerm_monitor_metric_alert" "high_cpu" {
  name                = "alert-prod-vm-cpu-high"
  resource_group_name = var.management_rg
  scopes              = [var.prod_app_vm_id]
  description         = "Alert when migrated App VM CPU exceeds 85%"

  criteria {
    metric_namespace = "Microsoft.Compute/virtualMachines"
    metric_name      = "Percentage CPU"
    aggregation      = "Average"
    operator         = "GreaterThan"
    threshold        = 85
  }
}`
  },
  {
    id: 'vars-outputs',
    label: 'variables.tf, outputs.tf & tfvars',
    filename: 'terraform/variables.tf · outputs.tf · environments/prod/terraform.tfvars',
    code: `# terraform/variables.tf
variable "location" {
  type        = string
  description = "Primary Azure region for Landing Zone"
  default     = "centralindia"
}

variable "common_tags" {
  type        = map(string)
  description = "Mandatory FinOps and governance tags"
}

# terraform/environments/prod/terraform.tfvars
location = "centralindia"
common_tags = {
  environment = "production"
  workload    = "erp-migration-lab"
  managed_by  = "terraform"
  owner       = "cloudopspro"
}

# terraform/outputs.tf
output "hub_vnet_id" {
  value = module.networking.hub_vnet_id
}

output "bastion_dns_name" {
  value = module.security.bastion_dns_name
}`
  }
];

export const cicdPipelineStages = [
  { step: '01', name: 'Git Commit', detail: 'PR pushed to repo (`dev` -> `main`)' },
  { step: '02', name: 'Terraform Format', detail: '`terraform fmt -check -recursive`' },
  { step: '03', name: 'Terraform Validate', detail: '`terraform init` & `validate`' },
  { step: '04', name: 'Security Scan', detail: '`tfsec` & `Checkov` IaC policies' },
  { step: '05', name: 'Terraform Plan', detail: 'Preview Azure resource diffs' },
  { step: '06', name: 'Approval Gate', detail: 'Lead reviewer sign-off for Prod' },
  { step: '07', name: 'Terraform Apply', detail: 'OIDC passwordless Azure deploy' },
  { step: '08', name: 'Infra Deployed', detail: 'Monitor & Backup active' }
];

export const cicdWorkflowYaml = `name: Azure Migration Terraform CI/CD

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

permissions:
  id-token: write
  contents: read

jobs:
  validate_and_scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: hashicorp/setup-terraform@v3

      - name: Terraform Format Check
        run: terraform fmt -check -recursive

      - name: Terraform Init & Validate
        working-directory: ./terraform
        run: |
          terraform init -backend=false
          terraform validate

      - name: Security Scan (tfsec & Checkov)
        uses: aquasecurity/tfsec-action@v1.0.3
        with:
          working_directory: ./terraform

      - name: Checkov Policy Scan
        uses: bridgecrewio/checkov-action@v12
        with:
          directory: ./terraform
          framework: terraform

  plan_and_apply:
    needs: validate_and_scan
    runs-on: ubuntu-latest
    environment: production   # Enforces Manual Approval Gate
    steps:
      - uses: actions/checkout@v4
      - uses: azure/login@v2
        with:
          client-id: \${{ secrets.AZURE_CLIENT_ID }}
          tenant-id: \${{ secrets.AZURE_TENANT_ID }}
          subscription-id: \${{ secrets.AZURE_SUBSCRIPTION_ID }}

      - name: Terraform Init & Plan
        working-directory: ./terraform
        run: |
          terraform init
          terraform plan -var-file="environments/prod/terraform.tfvars" -out=tfplan

      - name: Terraform Apply
        if: github.ref == 'refs/heads/main'
        working-directory: ./terraform
        run: terraform apply -auto-approve tfplan`;

export const migrationInventoryMetrics = [
  { label: 'Total Servers (Demo)', value: '20', note: 'On-Prem ESXi Inventory' },
  { label: 'Windows / Linux', value: '11 / 9', note: 'Dual OS Fleet' },
  { label: 'Web / App / SQL DB', value: '2 / 2 / 2', note: 'Core 3-Tier Stack' },
  { label: 'Dev & QA / Production', value: '6 / 10*', note: '+ 2 DCs, 1 File, 1 Test' }
];

export const migrationInventoryServers = [
  { id: 'ONPREM-DC-01', role: 'Domain Controller (AD DS)', os: 'Windows', env: 'Identity', wave: 'Wave 1', strategy: 'Rehost', status: 'Validated (Lab)', target: 'Azure VM (Prod Spoke)' },
  { id: 'ONPREM-DC-02', role: 'Domain Controller (Backup DNS)', os: 'Windows', env: 'Identity', wave: 'Wave 1', strategy: 'Rehost', status: 'Validated (Lab)', target: 'Azure VM (Prod Spoke)' },
  { id: 'ONPREM-FILE-01', role: 'Engineering File Server', os: 'Windows', env: 'Shared', wave: 'Wave 1', strategy: 'Replatform', status: 'Synced (Lab)', target: 'Azure Storage Files' },
  { id: 'ONPREM-DEV-WEB', role: 'Dev Web Portal', os: 'Linux', env: 'Dev', wave: 'Wave 2', strategy: 'Rehost', status: 'Migrated (Lab)', target: 'Dev Spoke VM (10.1.1.x)' },
  { id: 'ONPREM-DEV-APP', role: 'Dev ERP API Service', os: 'Linux', env: 'Dev', wave: 'Wave 2', strategy: 'Refactor', status: 'Migrated (Lab)', target: 'Dev Spoke VM (10.1.2.x)' },
  { id: 'ONPREM-DEV-SQL', role: 'Dev SQL Database', os: 'Windows', env: 'Dev', wave: 'Wave 2', strategy: 'Replatform', status: 'Migrated (Lab)', target: 'Azure SQL DB (Dev)' },
  { id: 'ONPREM-QA-WEB', role: 'QA Test Web Node', os: 'Linux', env: 'QA', wave: 'Wave 2', strategy: 'Rehost', status: 'Migrated (Lab)', target: 'Dev Spoke VM (10.1.1.x)' },
  { id: 'ONPREM-QA-APP', role: 'QA Integration API', os: 'Linux', env: 'QA', wave: 'Wave 2', strategy: 'Rehost', status: 'Migrated (Lab)', target: 'Dev Spoke VM (10.1.2.x)' },
  { id: 'ONPREM-TST-01', role: 'Performance Test Runner', os: 'Linux', env: 'Testing', wave: 'Wave 2', strategy: 'Rehost', status: 'Migrated (Lab)', target: 'Dev Spoke VM (10.1.2.x)' },
  { id: 'ONPREM-WEB-01', role: 'Prod Web Server 01', os: 'Linux', env: 'Production', wave: 'Wave 3', strategy: 'Refactor', status: 'Cutover Ready', target: 'App GW + Prod VM 01' },
  { id: 'ONPREM-WEB-02', role: 'Prod Web Server 02', os: 'Linux', env: 'Production', wave: 'Wave 3', strategy: 'Rehost', status: 'Cutover Ready', target: 'App GW + Prod VM 02' },
  { id: 'ONPREM-APP-01', role: 'Prod App Server 01', os: 'Linux', env: 'Production', wave: 'Wave 3', strategy: 'Rehost', status: 'Cutover Ready', target: 'Internal LB + Prod VM 01' },
  { id: 'ONPREM-APP-02', role: 'Prod App Server 02', os: 'Linux', env: 'Production', wave: 'Wave 3', strategy: 'Rehost', status: 'Cutover Ready', target: 'Internal LB + Prod VM 02' },
  { id: 'ONPREM-AUTH-01', role: 'SSO & API Gateway Helper', os: 'Windows', env: 'Production', wave: 'Wave 3', strategy: 'Replatform', status: 'Cutover Ready', target: 'Entra ID + Prod VM' },
  { id: 'ONPREM-SQL-01', role: 'Prod SQL Server Primary', os: 'Windows', env: 'Production', wave: 'Wave 4', strategy: 'Replatform', status: 'Cutover Ready', target: 'Azure SQL DB (Private EP)' },
  { id: 'ONPREM-SQL-02', role: 'Prod SQL Reporting Replica', os: 'Windows', env: 'Production', wave: 'Wave 4', strategy: 'Replatform', status: 'Cutover Ready', target: 'Azure SQL Read Replica' },
  { id: 'ONPREM-RPT-01', role: 'BI Reporting Server', os: 'Windows', env: 'Production', wave: 'Wave 4', strategy: 'Rehost', status: 'Cutover Ready', target: 'Prod Spoke VM (10.2.2.x)' },
  { id: 'ONPREM-BATCH-01', role: 'Nightly ERP Batch Worker', os: 'Linux', env: 'Production', wave: 'Wave 4', strategy: 'Rehost', status: 'Cutover Ready', target: 'Prod Spoke VM (10.2.2.x)' },
  { id: 'ONPREM-MON-01', role: 'Legacy Monitoring Node', os: 'Windows', env: 'Production', wave: 'Wave 4', strategy: 'Replatform', status: 'Consolidated', target: 'Azure Monitor + Log Analytics' },
  { id: 'ONPREM-BAK-01', role: 'Legacy Backup Agent Server', os: 'Windows', env: 'Production', wave: 'Wave 4', strategy: 'Replatform', status: 'Consolidated', target: 'Azure Backup Vault' }
];

export const migrationChallenges = [
  {
    title: 'IP Address Conflicts',
    problem: 'Legacy VLAN subnets (`192.168.10.0/24`) risked overlapping with branch office LANs when peered over VPN.',
    solution: 'Planned clean, non-overlapping `/16` VNets in Azure (`10.0.0.0/16` Hub, `10.1.0.0/16` Dev, `10.2.0.0/16` Prod) validated prior to peering.'
  },
  {
    title: 'Application Dependency Issues',
    problem: 'Hardcoded IP references inside legacy config files caused connection drops when Web & App tiers migrated separately.',
    solution: 'Used Azure Migrate dependency graphs to group Web + App servers into Wave 3 and moved host lookups to Private DNS zones.'
  },
  {
    title: 'Firewall Rules & UDR Blocking',
    problem: 'Strict Hub Azure Firewall and subnet NSGs initially blocked telemetry agent traffic and SQL replication ports.',
    solution: 'Audited Azure Firewall logs in Log Analytics and scoped minimal port rules (`443`, `1433`, Azure Monitor endpoints) via Terraform.'
  },
  {
    title: 'Database Downtime Risk',
    problem: 'Copying multi-hundred-GB SQL databases during business hours would cause hours of manufacturing downtime.',
    solution: 'Pre-seeded database replication ahead of time and executed final log cutover inside a short scheduled maintenance window.'
  },
  {
    title: 'DNS Propagation Delays',
    problem: 'Client browsers and ERP APIs cached stale on-prem IPs after Production failover.',
    solution: 'Reduced DNS TTL to 60 seconds 48 hours before Wave 3–4 cutover and validated split-horizon DNS in Entra/Private DNS.'
  },
  {
    title: 'VM Size & Azure Quota Limits',
    problem: 'Default trial/pay-as-you-go vCPU regional quota caused provisioning failure during parallel Terraform VM creation.',
    solution: 'Right-sized SKUs (`Standard_D4s_v5` / `B2ms` for Dev) via Azure Migrate metrics and submitted vCPU quota increase prior to Wave 2.'
  },
  {
    title: 'Security & Compliance Gaps',
    problem: 'Legacy servers relied on shared local admin accounts and public RDP jump ports.',
    solution: 'Removed all VM Public IPs, enabled Azure Bastion + Entra ID RBAC, and moved credentials into Azure Key Vault with Managed Identity.'
  },
  {
    title: 'Rollback Planning',
    problem: 'A failed cutover without fallback could stall plant operations Monday morning.',
    solution: 'Kept ESXi VMs intact in cold standby for 14 days post-cutover alongside fast DNS rollback and Recovery Vault pre-cutover snapshots.'
  }
];

export const migrationFinalResults = [
  {
    title: 'Cloud Infrastructure Provisioned',
    detail: 'Hub VNet, Dev Spoke, and Prod Spoke VNets provisioned cleanly across separated Resource Groups (Simulated Lab).'
  },
  {
    title: 'Server Migration Completed (20/20)',
    detail: 'All 20 demo inventory servers mapped across 4 controlled waves (Rehost, Replatform, Refactor) into Azure targets.'
  },
  {
    title: 'Network Connectivity Validated',
    detail: 'Hybrid Site-to-Site VPN Gateway, VNet Peering, Application Gateway WAF, and Private SQL Endpoints verified end to end.'
  },
  {
    title: 'Security Policies Implemented',
    detail: 'Zero Public IPs on internal VMs; Bastion, Azure Firewall, NSGs, Entra ID RBAC, and Key Vault secrets enforced.'
  },
  {
    title: 'Backup & Monitoring Configured',
    detail: 'Daily Azure Backup Vault policies and centralized Azure Monitor + Log Analytics CPU/5xx/Firewall alerts enabled.'
  },
  {
    title: 'Infrastructure Automated with Terraform',
    detail: 'Modular HCL codebase delivered via GitHub Actions CI/CD with `tfsec`/`Checkov` scans and Manual Approval Gates.'
  }
];
