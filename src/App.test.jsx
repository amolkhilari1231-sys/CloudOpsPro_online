import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import App from './App';
import { findTool, projects, services, SITE_CONFIG } from './data/portfolioData';

describe('CloudOpsPro Multi-Page DevOps Portfolio', () => {
  let errorSpy;
  let warnSpy;

  beforeEach(() => {
    window.location.hash = '';
    window.scrollTo = vi.fn();
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) }
    });
    errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    errorSpy.mockRestore();
    warnSpy.mockRestore();
  });

  it('renders clean Home page with AI/Cloud pillars, GitHub repos, hero image, and zero Resume/CV links', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Zero-Trust Azure Cloud,'
    );
    expect(screen.getByText(/AIOps, MCP & RAG Pipelines/i)).toBeInTheDocument();
    expect(screen.getByText('Axion-Telemetry')).toBeInTheDocument();
    expect(screen.getByText('Azure-enterprises-zone')).toBeInTheDocument();
    const heroImg = screen.getByRole('img', { name: /DevOps and DevSecOps Infinity Pipeline/i });
    expect(heroImg).toHaveAttribute('src', '/hero-devsecops.jpg');
    expect(document.getElementById('resume')).not.toBeInTheDocument();
    expect(screen.queryAllByRole('link', { name: /Resume|CV/i })).toHaveLength(0);
    expect(document.getElementById('services')).not.toBeInTheDocument();
    expect(screen.getAllByText(/Amol Khilari/i).length).toBeGreaterThanOrEqual(2);
    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it('opens ToolDetailModal showing engineering benefits and jumps to related tasks', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /AIOps & MCP Tooling/i }));

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Key Engineering Benefits')).toBeInTheDocument();
    expect(within(dialog).getByText('Practical Use Cases')).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: /Explore Related Tasks/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.getElementById('tasks')).toBeInTheDocument();
  });

  it('switches pages cleanly when clicking Services, Tasks, Projects, Experience, Journal, Contact, and Hire', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });

    // Services page
    fireEvent.click(within(nav).getByRole('link', { name: 'Services' }));
    expect(document.getElementById('services')).toBeInTheDocument();
    expect(document.getElementById('home')).not.toBeInTheDocument();
    expect(document.getElementById('tasks')).not.toBeInTheDocument();

    // Tasks page
    fireEvent.click(within(nav).getByRole('link', { name: 'Tasks' }));
    expect(document.getElementById('tasks')).toBeInTheDocument();
    expect(document.getElementById('services')).not.toBeInTheDocument();

    // Projects page
    fireEvent.click(within(nav).getByRole('link', { name: 'Projects' }));
    expect(document.getElementById('projects')).toBeInTheDocument();
    expect(document.getElementById('tasks')).not.toBeInTheDocument();

    // Experience page
    fireEvent.click(within(nav).getByRole('link', { name: 'Experience' }));
    expect(document.getElementById('experience')).toBeInTheDocument();
    expect(document.getElementById('projects')).not.toBeInTheDocument();

    // Journal page
    fireEvent.click(within(nav).getByRole('link', { name: 'Journal' }));
    expect(document.getElementById('journal')).toBeInTheDocument();

    // Contact page (distinct from Hire)
    fireEvent.click(within(nav).getByRole('link', { name: 'Contact' }));
    expect(document.getElementById('contact')).toBeInTheDocument();
    expect(document.getElementById('hire')).not.toBeInTheDocument();

    // Hire for a Project page (distinct from Contact)
    fireEvent.click(screen.getAllByRole('link', { name: /Hire for a Project/i })[0]);
    expect(document.getElementById('hire')).toBeInTheDocument();
    expect(document.getElementById('contact')).not.toBeInTheDocument();
  });

  it('toggles mobile navigation drawer and navigates to pages cleanly', () => {
    render(<App />);
    const toggleBtn = screen.getByRole('button', { name: /open navigation menu/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    const drawer = document.getElementById('mobile-nav-drawer');
    expect(within(drawer).queryByRole('link', { name: 'Resume' })).not.toBeInTheDocument();

    fireEvent.click(within(drawer).getByRole('link', { name: 'Services' }));
    expect(document.getElementById('services')).toBeInTheDocument();
    expect(document.getElementById('mobile-nav-drawer')).not.toBeInTheDocument();
  });

  it('opens ServiceModal on Services page and transitions to Hire page pre-selecting that service', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    fireEvent.click(within(nav).getByRole('link', { name: 'Services' }));

    fireEvent.click(
      screen.getByRole('button', { name: /Inspect Terraform & IaC Automation details/i })
    );
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('SERVICE SPECIFICATION · 02')).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole('button', { name: /Hire for Terraform & IaC Automation/i })
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.getElementById('hire')).toBeInTheDocument();
    expect(screen.getByLabelText('Service Needed')).toHaveValue('Terraform & IaC Automation');
  });

  it('filters and opens 16-point TaskDetailModal on Tasks page', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    fireEvent.click(within(nav).getByRole('link', { name: 'Tasks' }));

    fireEvent.click(screen.getByRole('tab', { name: /^DevSecOps/i }));
    fireEvent.change(screen.getByLabelText(/Search tasks and technologies/i), {
      target: { value: 'TruffleHog' }
    });

    fireEvent.click(
      screen.getByRole('button', {
        name: /Open task details for Secret Detection, Code Quality & Infra Testing/i
      })
    );
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Objective')).toBeInTheDocument();
    expect(within(dialog).getByText('Step-by-Step Implementation')).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: /Done Viewing/i })).toBeInTheDocument();
  });

  it('opens dedicated ProjectDetailPage with architecture diagram, explanation, and supports Back button', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    fireEvent.click(within(nav).getByRole('link', { name: 'Projects' }));

    fireEvent.click(
      screen.getByRole('button', {
        name: /Open dedicated project page for Three-Tier Azure Hub-Spoke Landing Zone/i
      })
    );
    expect(screen.getByText(/Project Overview/i)).toBeInTheDocument();
    expect(screen.getByText(/Three-Tier Architecture Explained/i)).toBeInTheDocument();
    expect(screen.getByText(/Hub-Spoke Network Architecture Explained/i)).toBeInTheDocument();
    expect(screen.getByText(/Azure Resource Groups Design/i)).toBeInTheDocument();
    expect(screen.getByText(/Detailed Network, Subnet & Configuration Tables/i)).toBeInTheDocument();
    expect(screen.getByText(/Role of Each Service & Tool/i)).toBeInTheDocument();
    expect(screen.getByText(/Security Design/i)).toBeInTheDocument();
    expect(screen.getByText(/Structure, Execution Process & Reusable Modules/i)).toBeInTheDocument();
    expect(screen.getByText(/Terraform Remote Backend/i)).toBeInTheDocument();
    expect(screen.getByText(/Azure DevOps CI\/CD Pipeline Automation/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Expand Three-Tier Azure Hub-Spoke/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Back to All Projects/i }));
    expect(document.getElementById('projects')).toBeInTheDocument();
  });

  it('validates Contact page quick message form separately from Hire page project scope form', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });

    // Test Contact Page
    fireEvent.click(within(nav).getByRole('link', { name: 'Contact' }));
    expect(screen.getByText(SITE_CONFIG.phone)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: 'Rohan' } });
    fireEvent.change(screen.getByLabelText(/Your Email/i), { target: { value: 'rohan@test.com' } });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Hello Amol, would like to connect regarding Azure roles.' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText(/Thanks, Rohan!/i)).toBeInTheDocument();

    // Test Hire for a Project Page separately
    fireEvent.click(screen.getAllByRole('link', { name: /Hire for a Project/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/i }));
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: 'Priya Nair' } });
    fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'priya@acme.io' } });
    fireEvent.change(screen.getByLabelText(/Project Requirements/i), {
      target: { value: 'Need Terraform Azure Landing Zone + DevSecOps pipeline setup.' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/i }));
    expect(screen.getByText(/Project brief validated & ready to send/i)).toBeInTheDocument();
  });

  it('wires GitHub, LinkedIn, Phone, and Email links to Amol Khilari destinations', () => {
    render(<App />);
    const phoneLinks = screen.getAllByRole('link', { name: /9130658696|Call Mobile Number/i });
    expect(phoneLinks.length).toBeGreaterThanOrEqual(2);
    phoneLinks.forEach((l) => expect(l).toHaveAttribute('href', SITE_CONFIG.phoneHref));

    screen.getAllByRole('link', { name: /GitHub/i }).forEach((l) =>
      expect(l).toHaveAttribute('href', SITE_CONFIG.githubUrl)
    );
    screen.getAllByRole('link', { name: /LinkedIn/i }).forEach((l) =>
      expect(l).toHaveAttribute('href', SITE_CONFIG.linkedinUrl)
    );
  });

  it('removes code snippet boxes from Projects/ProjectDetailPage and opens ToolDetailModal for every Tools Used badge', () => {
    projects.forEach((proj) => {
      proj.stack.forEach((toolName) => {
        const resolved = findTool(toolName);
        expect(resolved, `Expected tool definition for ${toolName}`).toBeTruthy();
        expect(resolved.howItWorks).toBeTruthy();
        expect(resolved.benefits.length).toBeGreaterThan(0);
        expect(resolved.useCases.length).toBeGreaterThan(0);
      });
    });

    services.forEach((svc) => {
      svc.tools.forEach((toolName) => {
        const resolved = findTool(toolName);
        expect(resolved, `Expected tool definition for service tool ${toolName}`).toBeTruthy();
      });
    });

    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    fireEvent.click(within(nav).getByRole('link', { name: 'Projects' }));

    expect(screen.queryByRole('button', { name: /Quick Code/i })).not.toBeInTheDocument();
    expect(document.querySelector('.snippet-box')).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', {
        name: /Open dedicated project page for Azure DevSecOps Security & Key Vault Flow/i
      })
    );

    expect(document.querySelector('.snippet-box')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /View GitHub Repository/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Discuss Similar Project/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Microsoft Entra ID' }));
    let dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Microsoft Entra ID')).toBeInTheDocument();
    expect(within(dialog).getByText('How It Works in Real Projects')).toBeInTheDocument();
    expect(within(dialog).getByText('Key Engineering Benefits')).toBeInTheDocument();
    expect(dialog.querySelector('.snippet-box')).not.toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: /Close tool details/i }));

    fireEvent.click(screen.getByRole('button', { name: 'Azure Key Vault' }));
    dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Azure Key Vault')).toBeInTheDocument();
    expect(within(dialog).getByText('Practical Use Cases')).toBeInTheDocument();
  });

  it('includes Terraform Module Architecture and GitHub Actions CI/CD diagrams and projects', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    fireEvent.click(within(nav).getByRole('link', { name: 'Projects' }));

    expect(screen.getByText('Terraform Module Architecture (Azure IaC)')).toBeInTheDocument();
    expect(screen.getByText('GitHub Actions CI/CD & OIDC Multi-Env Pipeline')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Terraform Modules Arch' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'GitHub Actions CI/CD' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'GitHub Actions CI/CD' }));
    expect(
      screen.getByRole('img', { name: /GitHub Actions CI\/CD architecture diagram/i })
    ).toHaveAttribute('src', '/diagrams/arch-github-actions-cicd.jpg');
  });

  it('opens the On-Premises to Azure Cloud Migration project page with all 10 sections and 20-server inventory', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    fireEvent.click(within(nav).getByRole('link', { name: 'Projects' }));

    fireEvent.click(
      screen.getByRole('button', {
        name: /Open dedicated project page for On-Premises Data Center to Microsoft Azure Cloud Migration/i
      })
    );

    expect(screen.getByText(/Project Overview & Migration Objectives/i)).toBeInTheDocument();
    expect(screen.getByText(/Expected Cloud Outcomes/i)).toBeInTheDocument();
    expect(screen.getByText(/Existing On-Premises Architecture \(20 Servers\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Target Microsoft Azure Hub-Spoke Architecture/i)).toBeInTheDocument();
    expect(screen.getByText(/10-Phase Migration Workflow/i)).toBeInTheDocument();
    expect(screen.getByText(/Migration Strategy \(6Rs, Waves, Downtime & Rollback\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Terraform Infrastructure as Code Implementation/i)).toBeInTheDocument();
    expect(screen.getByText(/GitHub Actions CI\/CD & Security Pipeline/i)).toBeInTheDocument();
    expect(screen.getByText(/20-Server Migration Inventory Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/OS & Environment Distribution/i)).toBeInTheDocument();
    expect(screen.getByText(/Migration Waves \(20 Servers\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Migration Status \(Demo Lab\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Migration Challenges & Engineering Solutions/i)).toBeInTheDocument();
    expect(screen.getByText(/Final Results \(Simulated Enterprise Migration Lab\)/i)).toBeInTheDocument();

    // Verify 20-server inventory filtering
    expect(screen.getByText(/Showing 20 of 20 servers/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Wave 4' }));
    expect(screen.getByText(/Showing 6 of 20 servers/i)).toBeInTheDocument();
    expect(screen.getByText('ONPREM-SQL-01')).toBeInTheDocument();

    // Verify interactive Terraform tab switching
    fireEvent.click(screen.getByRole('tab', { name: /modules\/security/i }));
    expect(screen.getByText(/terraform\/modules\/security\/main\.tf/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /variables\.tf, outputs\.tf & tfvars/i }));
    expect(
      screen.getByText('terraform/variables.tf · outputs.tf · environments/prod/terraform.tfvars')
    ).toBeInTheDocument();

    // Verify clickable Tools Used badge works inside MigrationProjectPage
    expect(
      screen.getByRole('img', {
        name: /On-Premises Data Center to Microsoft Azure Cloud Migration architecture diagram/i
      })
    ).toHaveAttribute('src', '/diagrams/arch-onprem-azure-migration.jpg');

    fireEvent.click(screen.getByRole('button', { name: 'Azure Migrate' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Azure Migrate & Azure Backup')).toBeInTheDocument();
  });

  it('cycles through all 6 Home Hero visual slides using Next, Prev, and slide dots', () => {
    render(<App />);
    expect(screen.getByText('01 / 06')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next hero slide/i }));
    expect(screen.getByText('02 / 06')).toBeInTheDocument();
    expect(screen.getByText('PROJECT 01 · AZURE LANDING ZONE')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Go to slide 6/i }));
    expect(screen.getByText('06 / 06')).toBeInTheDocument();
    expect(screen.getByText('PROJECT 05 · BLUE-GREEN & GITOPS')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Expand current hero slide/i }));
    expect(screen.getByRole('dialog', { name: /Expanded hero visual/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close hero visual preview/i }));

    fireEvent.click(screen.getByRole('button', { name: /Previous hero slide/i }));
    expect(screen.getByText('05 / 06')).toBeInTheDocument();
  });

  it('displays Projects Completion Dashboard for all 17 projects and supports status, domain & search filtering', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    fireEvent.click(within(nav).getByRole('link', { name: 'Projects' }));

    expect(
      screen.getByText(/14 of 17 Cloud & DevOps Projects Completed \(82%\)/i)
    ).toBeInTheDocument();
    expect(screen.getByText('Centralized Monitoring & Alerting Platform')).toBeInTheDocument();
    expect(screen.getByText('Azure FinOps & Cost Optimization')).toBeInTheDocument();
    expect(screen.getByText('Self-Service DevOps Platform')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Active Study \(3\)/i }));
    expect(screen.getByText('GitOps-Based Infrastructure & Application Management')).toBeInTheDocument();
    expect(screen.queryByText('Azure FinOps & Cost Optimization')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /All \(17\)/i }));
    fireEvent.click(screen.getByRole('tab', { name: 'Monitoring & FinOps' }));
    expect(screen.getByText('Centralized Monitoring & Alerting Platform')).toBeInTheDocument();
    expect(screen.getByText('Azure FinOps & Cost Optimization')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Centralized Monitoring & Alerting Platform architecture diagram/i })
    ).toHaveAttribute('src', '/diagrams/arch-monitoring-alerting.svg');
    expect(
      screen.getByRole('img', { name: /Azure FinOps & Cost Optimization architecture diagram/i })
    ).toHaveAttribute('src', '/diagrams/arch-finops-cost.svg');
  });
});
