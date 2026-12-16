import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  ShieldCheck,
  X
} from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'devsecops-infinity',
    src: '/hero-devsecops.jpg',
    alt: 'DevOps and DevSecOps Infinity Pipeline connecting Code, Security Scanning, Containers, and Azure Cloud',
    badge: 'ZERO-TRUST DEVSECOPS ARCHITECTURE',
    tag: 'AZURE · TERRAFORM · AIOPS',
    title: 'Zero-Trust DevSecOps & Azure Delivery Pipeline',
    targetPage: 'projects',
    highlights: ['Code & IaC', 'Shift-Left Scan', 'Docker & Containers', 'Azure Cloud']
  },
  {
    id: 'hub-spoke-landing-zone',
    src: '/slides/slide-hubspoke-landingzone.jpg',
    alt: '3D Three-Tier Azure Hub-and-Spoke Landing Zone with central Firewall/Bastion Hub and isolated Web, App, and Database tiers',
    badge: 'PROJECT 01 · AZURE LANDING ZONE',
    tag: 'HUB-SPOKE · FIREWALL · 3-TIER',
    title: 'Three-Tier Azure Hub-Spoke Landing Zone',
    targetPage: 'project/hub-spoke-azure-landing-zone',
    highlights: ['Hub Firewall & Bastion', 'VNet Peering', 'Isolated App Tier', 'Private DB Vault']
  },
  {
    id: 'azure-migration-3d',
    src: '/slides/slide-azure-migration.jpg',
    alt: '3D On-Premises VMware data center racks migrating across an encrypted VPN tunnel into Microsoft Azure cloud clusters and SQL database',
    badge: 'PROJECT 02 · CLOUD MIGRATION',
    tag: 'AZURE MIGRATE · VPN · 20 SERVERS',
    title: 'On-Premises Data Center to Azure Cloud Migration',
    targetPage: 'project/on-prem-to-azure-migration',
    highlights: ['20 VMware Servers', 'Site-to-Site VPN', 'Wave Cutover', 'Azure Backup Vault']
  },
  {
    id: 'terraform-cicd-pipeline',
    src: '/slides/slide-terraform-cicd.jpg',
    alt: '3D Terraform Infrastructure as Code CI/CD pipeline showing code blocks, security shield scan, approval lock gate, and provisioned cloud servers',
    badge: 'PROJECT 03 · TERRAFORM & CI/CD',
    tag: 'MODULES · TFSEC · APPROVAL GATE',
    title: 'Terraform IaC Modules & DevSecOps CI/CD Pipeline',
    targetPage: 'project/terraform-module-architecture',
    highlights: ['Reusable Modules', 'tfsec & TFLint', 'Manual Approval', 'Blob State Lock']
  },
  {
    id: 'monitoring-finops-3d',
    src: '/slides/slide-monitoring-finops.jpg',
    alt: '3D Azure Monitoring and FinOps command center showing Prometheus/Grafana telemetry waveforms and cloud budget gauges connected to VM pods',
    badge: 'PROJECT 04 · MONITORING & FINOPS',
    tag: 'PROMETHEUS · GRAFANA · COST MGMT',
    title: 'Centralized Monitoring, Alerting & Azure FinOps',
    targetPage: 'project/centralized-monitoring-alerting-platform',
    highlights: ['Multi-VM Metrics', 'Grafana Dashboards', 'Budget Alerts', 'Unused Resource Audit']
  },
  {
    id: 'kubernetes-gitops-3d',
    src: '/slides/slide-kubernetes-gitops.jpg',
    alt: '3D Zero-Downtime Blue-Green Kubernetes deployment with central ingress router, blue and green container pod clusters, and GitOps Argo CD sync ring',
    badge: 'PROJECT 05 · BLUE-GREEN & GITOPS',
    tag: 'KUBERNETES · HELM · ARGO CD',
    title: 'Zero-Downtime Blue-Green & Argo CD GitOps Delivery',
    targetPage: 'project/zero-downtime-blue-green-deployment',
    highlights: ['Blue-Green Cutover', 'Health Probes', 'Argo CD Sync', 'Instant Rollback']
  }
];

export default function HeroImageSlider({ onOpenSlideTarget }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const touchStartX = useRef(null);

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIdx];

  useEffect(() => {
    if (!isAutoPlaying || isHovering || zoomOpen) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovering, zoomOpen, total]);

  useEffect(() => {
    if (!zoomOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  const goToPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goToNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (delta > 40) goToNext();
    else if (delta < -40) goToPrev();
    touchStartX.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') goToNext();
    else if (e.key === 'ArrowLeft') goToPrev();
  };

  return (
    <>
      <div
        className="hero-visual-card hero-slider-card"
        role="region"
        aria-roledescription="carousel"
        aria-label="CloudOpsPro Hero Visual Showcase"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="hero-visual-topbar">
          <span className="hero-visual-badge">
            <ShieldCheck size={14} /> {activeSlide.badge}
          </span>
          <div className="hero-slider-top-controls">
            <span className="track-badge">{activeSlide.tag}</span>
            <span className="hero-slide-counter" aria-live="polite">
              {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="hero-autoplay-btn"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'Pause slide auto-play' : 'Resume slide auto-play'}
              title={isAutoPlaying ? 'Pause auto-slide' : 'Resume auto-slide'}
            >
              {isAutoPlaying ? <Pause size={12} /> : <Play size={12} />}
            </button>
          </div>
        </div>

        <div className="hero-visual-img-box hero-slider-viewport">
          <div
            className="hero-slider-track"
            style={{ transform: `translateX(-${activeIdx * 100}%)` }}
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                className={`hero-slide-frame ${idx === activeIdx ? 'is-current' : ''}`}
                key={slide.id}
              >
                <img src={slide.src} alt={slide.alt} />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="hero-slide-arrow hero-slide-prev"
            onClick={goToPrev}
            aria-label="Previous hero slide"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            className="hero-slide-arrow hero-slide-next"
            onClick={goToNext}
            aria-label="Next hero slide"
          >
            <ChevronRight size={18} />
          </button>

          <div className="hero-slide-caption-bar">
            <div className="hero-slide-caption-text">
              <strong>{activeSlide.title}</strong>
            </div>
            <div className="hero-slide-actions-group">
              <button
                type="button"
                className="hero-slide-zoom-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Expand current hero slide"
              >
                <Maximize2 size={12} />
              </button>
              {onOpenSlideTarget && (
                <button
                  type="button"
                  className="hero-slide-open-btn"
                  onClick={() => onOpenSlideTarget(activeSlide.targetPage)}
                >
                  Explore <ArrowRight size={12} />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="hero-slider-thumbs" role="tablist" aria-label="Select hero showcase slide">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
              className={`hero-thumb-btn ${activeIdx === idx ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <img src={slide.src} alt="" aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="hero-visual-footer">
          {activeSlide.highlights.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      {zoomOpen && (
        <div
          className="detail-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded hero visual"
          onClick={() => setZoomOpen(false)}
        >
          <div className="diagram-lightbox" onClick={(e) => e.stopPropagation()}>
            <div className="diagram-lightbox-head">
              <span>{activeSlide.title}</span>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setZoomOpen(false)}
                aria-label="Close hero visual preview"
              >
                <X size={18} />
              </button>
            </div>
            <img src={activeSlide.src} alt={activeSlide.alt} />
          </div>
        </div>
      )}
    </>
  );
}
