import React, { useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowLeftRight,
  Cloud,
  Database,
  FileArchive,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  Network,
  Server,
  Shield,
  ShieldCheck
} from 'lucide-react';
import { azureNodeDetails, onPremNodeDetails } from '../content/azureMigrationData';

export function OnPremArchitectureDiagram() {
  const [activeId, setActiveId] = useState('esxi');
  const selected = onPremNodeDetails[activeId] || onPremNodeDetails.esxi;

  return (
    <div className="mig-diagram-shell" aria-label="Interactive On-Premises Data Center Architecture">
      <div className="mig-diagram-top">
        <span className="eyebrow">LEGACY ENVIRONMENT · 20 VIRTUAL MACHINES · ON-PREMISES</span>
        <span className="diagram-badge">CLICK ANY NODE TO INSPECT</span>
      </div>

      <div className="mig-onprem-grid">
        <button
          type="button"
          className={`mig-node mig-node-wide ${activeId === 'wan' ? 'is-selected' : ''}`}
          onClick={() => setActiveId('wan')}
        >
          <Globe size={16} />
          <div>
            <strong>Corporate WAN &amp; Internet Uplink</strong>
            <span>ISP + Branch Office MPLS &rarr; Inbound Web / VPN Traffic</span>
          </div>
        </button>

        <div className="mig-flow-connector" aria-hidden="true">
          <ArrowDown size={14} /> <span>Perimeter Firewall Inspection</span>
        </div>

        <button
          type="button"
          className={`mig-node mig-node-wide ${activeId === 'ciscoFw' ? 'is-selected' : ''}`}
          onClick={() => setActiveId('ciscoFw')}
        >
          <Shield size={16} />
          <div>
            <strong>Cisco Perimeter Firewall &amp; Core L3 Switch</strong>
            <span>LAN VLANs (`192.168.10.0/24` – `192.168.40.0/24`)</span>
          </div>
        </button>

        <div className="mig-flow-connector" aria-hidden="true">
          <ArrowDown size={14} /> <span>Internal VLAN Trunking</span>
        </div>

        <div className={`mig-esxi-cluster ${activeId === 'esxi' ? 'is-selected' : ''}`}>
          <button
            type="button"
            className="mig-cluster-banner"
            onClick={() => setActiveId('esxi')}
          >
            <Server size={15} />
            <span>VMware ESXi Virtualization Cluster (Shared SAN · 20 VMs Total)</span>
          </button>

          <div className="mig-vm-groups">
            <button
              type="button"
              className={`mig-subnode ${activeId === 'adDs' ? 'is-selected' : ''}`}
              onClick={() => setActiveId('adDs')}
            >
              <KeyRound size={15} />
              <strong>Active Directory (2 VMs)</strong>
              <span>2x Windows Domain Controllers + DNS</span>
            </button>

            <button
              type="button"
              className={`mig-subnode ${activeId === 'webTier' ? 'is-selected' : ''}`}
              onClick={() => setActiveId('webTier')}
            >
              <FileArchive size={15} />
              <strong>Web &amp; File Tier (3 VMs)</strong>
              <span>2x Web Servers + 1x Shared File Server</span>
            </button>

            <button
              type="button"
              className={`mig-subnode ${activeId === 'appData' ? 'is-selected' : ''}`}
              onClick={() => setActiveId('appData')}
            >
              <Database size={15} />
              <strong>App &amp; SQL Tier (4 VMs)</strong>
              <span>2x App Servers + 2x SQL DB Servers</span>
            </button>

            <button
              type="button"
              className={`mig-subnode ${activeId === 'nonProd' ? 'is-selected' : ''}`}
              onClick={() => setActiveId('nonProd')}
            >
              <Layers size={15} />
              <strong>Dev, QA, Test &amp; Prod Nodes (11 VMs)</strong>
              <span>Dev / QA / Testing + Reporting / Batch</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mig-inspector-box" aria-live="polite">
        <div className="mig-inspector-head">
          <span className="eyebrow">{selected.layer}</span>
          <strong>{selected.title}</strong>
        </div>
        <p>{selected.summary}</p>
        <div className="mig-inspector-tags">
          {selected.specs.map((spec) => (
            <span key={spec}>{spec}</span>
          ))}
        </div>
        <div className="guide-note">
          <Cloud size={14} />
          <span>
            <strong>Migration Target:</strong> {selected.migrationAction}
          </span>
        </div>
      </div>
    </div>
  );
}

export function TargetAzureArchitectureDiagram() {
  const [activeZone, setActiveZone] = useState('hub');
  const selected = azureNodeDetails[activeZone] || azureNodeDetails.hub;

  return (
    <div className="mig-diagram-shell" aria-label="Interactive Target Azure Hub-Spoke Landing Zone">
      <div className="mig-diagram-top">
        <span className="eyebrow">AZURE SUBSCRIPTION · HUB-SPOKE LANDING ZONE</span>
        <span className="diagram-badge">CLICK ANY ZONE TO INSPECT</span>
      </div>

      <div className="mig-azure-subscription">
        <div className="mig-ingress-strip">
          <div className="mig-pill-badge">
            <Globe size={13} /> Users (HTTPS 443) &rarr; Application Gateway WAF
          </div>
          <div className="mig-pill-badge">
            <ArrowLeftRight size={13} /> On-Prem Cisco ASA &harr; VPN Gateway (IPSec)
          </div>
        </div>

        <div className="mig-azure-layout">
          <button
            type="button"
            className={`mig-zone-card mig-zone-hub ${activeZone === 'hub' ? 'is-selected' : ''}`}
            onClick={() => setActiveZone('hub')}
          >
            <div className="mig-zone-head">
              <Shield size={16} />
              <span>HUB VNET · 10.0.0.0/16</span>
            </div>
            <small>RGs: rg-connectivity &amp; rg-hub-security</small>
            <ul>
              <li>Azure Firewall (10.0.1.0/26)</li>
              <li>Azure Bastion (10.0.2.0/26)</li>
              <li>VPN Gateway (10.0.3.0/27)</li>
            </ul>
          </button>

          <div className="mig-peering-col" aria-hidden="true">
            <div className="mig-peer-pill">VNet Peering</div>
            <div className="mig-peer-pill">UDR &rarr; Firewall</div>
            <div className="mig-peer-pill">NSG Isolation</div>
          </div>

          <div className="mig-spokes-col">
            <button
              type="button"
              className={`mig-zone-card ${activeZone === 'devSpoke' ? 'is-selected' : ''}`}
              onClick={() => setActiveZone('devSpoke')}
            >
              <div className="mig-zone-head">
                <Network size={16} />
                <span>DEV SPOKE VNET · 10.1.0.0/16</span>
              </div>
              <small>RG: rg-dev-workloads (NSG on all subnets)</small>
              <ul>
                <li>Web (10.1.1.0/24) · App (10.1.2.0/24)</li>
                <li>Data (10.1.3.0/24) · Dev / QA / Test VMs</li>
              </ul>
            </button>

            <button
              type="button"
              className={`mig-zone-card ${activeZone === 'prodSpoke' ? 'is-selected' : ''}`}
              onClick={() => setActiveZone('prodSpoke')}
            >
              <div className="mig-zone-head">
                <Server size={16} />
                <span>PROD SPOKE VNET · 10.2.0.0/16</span>
              </div>
              <small>RG: rg-prod-workloads (Zero VM Public IPs)</small>
              <ul>
                <li>App Gateway WAF + Internal Load Balancer (10.2.1.0/24)</li>
                <li>Azure VMs — Web, App &amp; AD DCs (10.2.2.0/24)</li>
                <li>Azure SQL Database Private Endpoint (10.2.3.0/24)</li>
              </ul>
            </button>
          </div>
        </div>

        <div className="mig-platform-row">
          <button
            type="button"
            className={`mig-zone-card ${activeZone === 'securityGovernance' ? 'is-selected' : ''}`}
            onClick={() => setActiveZone('securityGovernance')}
          >
            <div className="mig-zone-head">
              <ShieldCheck size={15} />
              <span>Security, Identity &amp; RBAC</span>
            </div>
            <small>RGs: rg-management &amp; rg-hub-security</small>
            <ul>
              <li>Microsoft Entra ID &amp; Managed Identity</li>
              <li>Azure Key Vault + Network Security Groups</li>
            </ul>
          </button>

          <button
            type="button"
            className={`mig-zone-card ${activeZone === 'opsContinuity' ? 'is-selected' : ''}`}
            onClick={() => setActiveZone('opsContinuity')}
          >
            <div className="mig-zone-head">
              <Activity size={15} />
              <span>Storage, Backup &amp; Observability</span>
            </div>
            <small>RG: rg-management · Recovery &amp; Log Analytics</small>
            <ul>
              <li>Azure Storage / Files &amp; Azure Backup Vault</li>
              <li>Azure Monitor &amp; Log Analytics Workspace</li>
            </ul>
          </button>
        </div>
      </div>

      <div className="mig-inspector-box" aria-live="polite">
        <div className="mig-inspector-head">
          <span className="eyebrow">{selected.layer}</span>
          <strong>{selected.title}</strong>
        </div>
        <p>{selected.summary}</p>
        <div className="mig-inspector-tags">
          {selected.components.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="guide-note">
          <Lock size={14} />
          <span>
            <strong>Traffic &amp; Control:</strong> {selected.trafficFlow}
          </span>
        </div>
      </div>
    </div>
  );
}
