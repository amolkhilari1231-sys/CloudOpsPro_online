# CloudOpsPro

**CloudOpsPro** is an Azure Cloud, DevSecOps, and AI Platform Consulting portfolio and interactive engineering showcase built with React and Vite. It presents practical DevOps tasks, modular Terraform architectures, cloud migration walkthroughs, and engineering notes while clearly distinguishing hands-on engineering practice, GitHub labs, and conceptual study.

## Features

- **Multi-Page Hash-Routed SPA**: Dedicated views for **Home** (`#home`), **Services** (`#services`), **Tasks** (`#tasks`), **Projects** (`#projects` & `#project/<id>`), **Experience** (`#experience`), **Journal** (`#journal`), **Contact** (`#contact`), and **Hire for a Project** (`#hire`).
- **Interactive Hero & Architecture Visuals**:
  - Multi-slide 3D showcase (`HeroImageSlider`) linking directly to featured project deep-dives.
  - Architecture diagram switcher covering Three-Tier Landing Zones, Terraform IaC workflows & module architecture, GitHub Actions CI/CD, Azure DevSecOps flow, AKS, Monitoring/FinOps, Backup/DR, GitOps (Argo CD), and more (`public/diagrams/`).
- **Projects Completion Dashboard & Deep-Dives**:
  - Track completion across **17** cloud & DevOps projects with status filters, domain filters, and search (`ProjectsDashboard`).
  - Dedicated interactive **On-Premises to Azure Migration** case study (`MigrationProjectPage`) featuring phase playback, Terraform module previews, CI/CD workflow YAML, and a filterable 20-server migration inventory.
- **Practical DevOps Tasks & Tooling Explorer**:
  - Searchable catalog of **15** hands-on DevOps tasks across Azure, Terraform, CI/CD, DevSecOps, Docker, and Linux & Kubernetes.
  - Interactive modals for **37** cloud/DevOps tools (`ToolDetailModal`), services (`ServiceModal`), tasks (`TaskDetailModal`), and **4** engineering journal entries (`JournalModal`).
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Keyboard-driven navigation and quick actions across pages, tasks, and external links (`CommandPalette`).

## Tech Stack

- **Frontend**: React 18, Vite 6, Lucide React
- **Styling**: Custom CSS (`src/style.css`) with Plus Jakarta Sans & JetBrains Mono fonts
- **Testing**: Vitest 5, React Testing Library, `@testing-library/jest-dom`, `jsdom`
- **Containerization & Serving**: Multi-stage Docker build (`node:22-alpine` -> `nginx:latest`) with gzip compression and asset caching via `nginx.conf`

## Project Structure

```text
CloudOpsPro_online/
├── public/
│   ├── hero-devsecops.jpg         # Hero banner visual
│   ├── diagrams/                  # Architecture diagrams (.jpg / .svg)
│   └── slides/                    # 3D hero slider visuals
├── src/
│   ├── components/                # UI modals, dashboards, command palette, migration views
│   ├── content/                   # JSON datasets & migration data (profile, projects, tasks, tools, journal)
│   ├── data/
│   │   └── portfolioData.js       # Data exports, tool lookup helper, services & standards config
│   ├── App.jsx                    # Hash router, page views, state management
│   ├── App.test.jsx               # Vitest + Testing Library test suite
│   ├── main.jsx                   # React entry point
│   └── style.css                  # Application styles
├── Dockerfile                     # Multi-stage Node build + Nginx runtime
├── docker-compose.yml             # Container service exposing port 8085 -> 80
├── nginx.conf                     # Nginx SPA fallback, gzip, and /assets/ caching
├── index.html                     # Document shell and metadata
├── package.json                   # Scripts and dependencies
└── vitest.config.js               # Vitest configuration (jsdom environment)
```

## Getting Started

### Prerequisites

- **Local development**: Node.js (v20+ or v22 recommended) and `npm`
- **Containerized deployment**: Docker and Docker Compose

### Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Vite development server:

   ```bash
   npm run dev
   ```

3. Build for production and preview locally:

   ```bash
   npm run build
   npm run preview
   ```

4. Run the test suite:

   ```bash
   npm test
   ```

### Running with Docker

Using Docker Compose (builds the image and serves the app at `http://localhost:8085`):

```bash
docker compose up -d --build
```

To stop the container:

```bash
docker compose down
```

Or build and run directly with Docker:

```bash
docker build -t cloudopspro:latest .
docker run -d -p 8085:80 --name cloudopspro-web cloudopspro:latest
```

> **Note**: `Dockerfile` intentionally copies `package.json` without `package-lock.json` so `npm install` resolves Linux musl optional binaries inside the `node:22-alpine` build stage.

## Customizing Content

All portfolio content is data-driven and organized under `src/content/` and `src/data/`:

- [src/content/profile.json](src/content/profile.json) — Brand details, bio, AI/Cloud pillars, featured GitHub repositories, experience tracks, and domains
- [src/content/projects.json](src/content/projects.json) — Project cards, statuses, domains, and architecture metadata
- [src/content/tasks.json](src/content/tasks.json) — Practical DevOps task breakdowns and categories
- [src/content/tools.json](src/content/tools.json) — Tool definitions, benefits, and use cases for `ToolDetailModal`
- [src/content/journal.json](src/content/journal.json) — Engineering journal articles
- [src/content/azureMigrationData.js](src/content/azureMigrationData.js) — Migration phases, strategies, Terraform snippets, CI/CD YAML, and 20-server inventory
- [src/data/portfolioData.js](src/data/portfolioData.js) — Service offerings, engineering standards, and console/category helpers

## Links

- **Website**: [cloudopspro.online](https://cloudopspro.online)
- **GitHub**: [github.com/amolkhilari1231-sys](https://github.com/amolkhilari1231-sys)
- **LinkedIn**: [linkedin.com/in/amol-khilari-400b11375](https://www.linkedin.com/in/amol-khilari-400b11375/)

add ymlpipeline