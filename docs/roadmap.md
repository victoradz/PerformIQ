# Delivery history and roadmap

## Enterprise prototype milestones (historical, based on project verification reports)
1. Requirements, role templates, KPI catalogue and architecture.
2. Restricted data resources and application scaffold.
3. Individual KPI calculations, assessment sections, goals and recommendations.
4. Functional tests and backend record-separation checks; correction of an inconsistent validated rating.
5. Centralized draft rule, workflow, notification and access-policy configuration.
6. Employee, manager, HR and executive fictional workspaces — functional acceptance reported.
7. Next: live workflow orchestration, identity enforcement and notification delivery.
8. Finalization, production cleanup, independent permission tests, HR rule approval, pilot and release.

These are milestone summaries, not a claim that the independent portfolio application contains the original deployment or its full source history.

## Portfolio reference releases
- v0.1.0: standalone read-only UI, synthetic sample catalogue, deterministic measurement and transition policy, local test suite and architecture documentation.
- v0.2 planned: API, database migrations, authenticated roles, review task persistence and append-only audit events.
- v0.3 planned: durable notification dispatcher, reminders, correction loop and immutable snapshot strategy.
- v1.0 planned: validated annual workflow, independent authorization testing, deployment and onboarding.
- v1.1 planned: goal progress, scheduled feedback and periodic dashboards.
- v2.0 planned: source connectors, versioned measurements, periodic reporting and annual rollups.

## Release gates
Test all calculation boundaries, duplicate and missing measurements, independent review records, unauthorized direct access, stale writes, retries, policy version changes and finalization. Remove all demo controls and synthetic records from any production deployment. Obtain publication and commercial rights before public or commercial release.
