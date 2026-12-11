# PerformIQ

**Workforce performance intelligence | Portfolio reference edition**

A role-based KPI and performance review platform designed to turn operational evidence into actionable feedback, reduce manual reporting, and coordinate review handoffs. Industry-neutral, synthetic data only. Working name; not a commercial release.

![Status](https://img.shields.io/badge/status-reference%20prototype-147d88)

## Run the demo
Open `index.html` locally in a browser, or serve the repository with `python -m http.server 8000` and visit `http://localhost:8000`. No account, service, dependency installation or employee data required. The demo is read-only: persona and reporting-period selectors change the displayed synthetic records, not the underlying data. Run `node --test tests/*.test.cjs` using Node.js 20+ to test the reference engine.

## Product scope and maturity
| Capability | Reference edition | Enterprise roadmap |
|---|---|---|
| Role-based KPI catalogue and weighted calculations | Implemented in local engine | Approved versioned rules |
| Employee, manager, HR and executive views | Read-only demonstration | Authenticated workspaces |
| Review lifecycle and correction routing | Local transition model, tested | Durable workflow and email delivery |
| Goal outcomes and periodic summaries | Synthetic in-memory calculations | Scheduled jobs and validated integrations |
| Record isolation | Local access-policy tests | Backend authorization, independent UAT |
| Operational data | Synthetic sample inputs | Attendance, LMS, task, CRM and service platform connectors |

The portfolio is a newly authored, standalone reference implementation inspired by an enterprise prototype developed with Power Apps, SharePoint and Power Automate. It is **not** an export of that deployment, a production-ready service, or a claim that live integrations have shipped. No organization-specific source files, templates, metrics, people, tenant details or secrets are included. The enterprise prototype reached functional workspace testing; live orchestration and production authorization remain implementation milestones.

## Engineering documentation
- [Architecture and data model](docs/architecture.md)
- [Lifecycle and permissions](docs/workflow.md)
- [Delivery history and roadmap](docs/roadmap.md)
- [Integration and reporting blueprint](docs/integrations.md)
- [Security and responsible measurement](SECURITY.md)
- [Power Platform reference patterns](power-platform/README.md)
- [Commercial product direction](docs/product.md)
- [Test evidence](docs/testing.md)

## Source tree
`src/engine.js` — dependency-free calculation, policy, workflow and reporting reference engine. `src/demo.js` — read-only UI. `config/sample-data.js` — synthetic roles, measurements and reviews. `tests/` — automated tests. `power-platform/` — generic deployment patterns (not importable solution). `.github/workflows/ci.yml` — CI definition, not yet run on GitHub.

## Rights
No open-source licence is granted by this repository. Verify ownership and publication permission before releasing any derivative of employment-related work. See [NOTICE](NOTICE.md).
